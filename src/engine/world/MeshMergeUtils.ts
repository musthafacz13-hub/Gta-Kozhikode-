import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface MergeStaticGroupOptions {
  /** Base name assigned to merged meshes */
  namePrefix?: string;
  /** Skip merging child meshes whose material or mesh flag indicates dynamic behavior */
  maxTrianglesPerBatch?: number;
}

interface MeshBatch {
  material: THREE.Material;
  castShadow: boolean;
  receiveShadow: boolean;
  renderOrder: number;
  geometries: THREE.BufferGeometry[];
  vertexCount: number;
}

const _rootInvMatrix = new THREE.Matrix4();
const _bakedMatrix = new THREE.Matrix4();

function hasNoMergeAncestor(obj: THREE.Object3D, stopAt: THREE.Object3D): boolean {
  let curr: THREE.Object3D | null = obj;
  while (curr && curr !== stopAt) {
    if (
      curr.userData?.noMerge ||
      curr.userData?.dynamic ||
      curr instanceof THREE.LOD ||
      curr instanceof THREE.InstancedMesh ||
      curr instanceof THREE.Points ||
      curr instanceof THREE.Line ||
      curr instanceof THREE.Light
    ) {
      return true;
    }
    curr = curr.parent;
  }
  return false;
}

function normalizeGeometryForMerge(
  source: THREE.BufferGeometry,
  transform: THREE.Matrix4
): THREE.BufferGeometry | null {
  const posAttr = source.getAttribute('position');
  if (!posAttr || posAttr.count === 0) return null;

  const working = source.index ? source.toNonIndexed() : source.clone();
  working.applyMatrix4(transform);

  const count = working.getAttribute('position').count;
  if (!working.getAttribute('normal')) {
    working.computeVertexNormals();
  }
  if (!working.getAttribute('uv')) {
    const uvs = new Float32Array(count * 2);
    working.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  }

  // Strip extra attributes (uv2, tangent, color) if inconsistent across primitives
  // unless standard position/normal/uv so mergeGeometries succeeds uniformly.
  const keepAttrs = new Set(['position', 'normal', 'uv']);
  for (const attrName of Object.keys(working.attributes)) {
    if (!keepAttrs.has(attrName)) {
      working.deleteAttribute(attrName);
    }
  }
  working.clearGroups();
  return working;
}

/**
 * Merges static single-material THREE.Mesh descendants inside `root` into material+shadow
 * batched meshes attached directly to `root`, dramatically cutting WebGL draw calls while
 * preserving any dynamic, LOD, instanced, or `userData.noMerge` subtrees.
 */
export function mergeGroupStaticMeshes(
  root: THREE.Group,
  options: MergeStaticGroupOptions = {}
): number {
  const namePrefix = options.namePrefix ?? 'merged';
  const maxVertsPerBatch = (options.maxTrianglesPerBatch ?? 48_000) * 3;

  root.updateMatrixWorld(true);
  _rootInvMatrix.copy(root.matrixWorld).invert();

  const meshesToMerge: THREE.Mesh[] = [];
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    if (obj instanceof THREE.InstancedMesh) return;
    if (!obj.visible) return;
    if (Array.isArray(obj.material)) return;
    if (hasNoMergeAncestor(obj, root)) return;
    if (!obj.geometry || !obj.geometry.getAttribute('position')) return;
    meshesToMerge.push(obj);
  });

  if (meshesToMerge.length <= 1) {
    return 0;
  }

  const batches = new Map<string, MeshBatch[]>();

  for (let i = 0; i < meshesToMerge.length; i++) {
    const mesh = meshesToMerge[i];
    const mat = mesh.material as THREE.Material;
    if (!mat) continue;

    _bakedMatrix.multiplyMatrices(_rootInvMatrix, mesh.matrixWorld);
    const baked = normalizeGeometryForMerge(mesh.geometry, _bakedMatrix);
    if (!baked) continue;

    const vertCount = baked.getAttribute('position').count;
    const key = `${mat.uuid}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}|${mesh.renderOrder}`;
    let list = batches.get(key);
    if (!list) {
      list = [];
      batches.set(key, list);
    }

    let target = list[list.length - 1];
    if (!target || target.vertexCount + vertCount > maxVertsPerBatch) {
      target = {
        material: mat,
        castShadow: mesh.castShadow,
        receiveShadow: mesh.receiveShadow,
        renderOrder: mesh.renderOrder,
        geometries: [],
        vertexCount: 0,
      };
      list.push(target);
    }

    target.geometries.push(baked);
    target.vertexCount += vertCount;
  }

  // Remove merged source meshes and prune empty static wrapper groups
  const affectedParents = new Set<THREE.Object3D>();
  for (let i = 0; i < meshesToMerge.length; i++) {
    const mesh = meshesToMerge[i];
    if (mesh.parent) {
      affectedParents.add(mesh.parent);
      mesh.parent.remove(mesh);
    }
    // Dispose non-shared geometries when safe; shared unit geometries are harmlessly skipped
    if (mesh.geometry && !mesh.geometry.userData?.shared && !mesh.geometry.userData?.sharedUnitGeometry) {
      mesh.geometry.dispose();
    }
  }

  // Prune empty non-protected subgroups left behind
  affectedParents.forEach((parent) => {
    let curr: THREE.Object3D | null = parent;
    while (curr && curr !== root) {
      const nextParent: THREE.Object3D | null = curr.parent;
      if (curr.children.length === 0 && !curr.userData?.keepEmpty && !curr.userData?.noMerge) {
        curr.parent?.remove(curr);
      } else {
        break;
      }
      curr = nextParent;
    }
  });

  let createdCount = 0;
  batches.forEach((list) => {
    for (let b = 0; b < list.length; b++) {
      const batch = list[b];
      if (batch.geometries.length === 0) continue;

      let mergedGeom: THREE.BufferGeometry | null = null;
      if (batch.geometries.length === 1) {
        mergedGeom = batch.geometries[0];
      } else {
        mergedGeom = mergeGeometries(batch.geometries, false);
        for (let g = 0; g < batch.geometries.length; g++) {
          batch.geometries[g].dispose();
        }
      }

      if (!mergedGeom) continue;
      mergedGeom.computeBoundingSphere();
      mergedGeom.computeBoundingBox();

      const mergedMesh = new THREE.Mesh(mergedGeom, batch.material);
      mergedMesh.name = `${namePrefix}_batch_${createdCount}`;
      mergedMesh.castShadow = batch.castShadow;
      mergedMesh.receiveShadow = batch.receiveShadow;
      mergedMesh.renderOrder = batch.renderOrder;
      root.add(mergedMesh);
      createdCount++;
    }
  });

  return meshesToMerge.length - createdCount;
}
