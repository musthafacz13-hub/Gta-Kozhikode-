/**
 * SpatialHashGrid2D
 * Zero-allocation (during queries) 2D uniform spatial hash grid for fast O(1) broadphase
 * collider, pedestrian, and vehicle proximity queries across large open worlds.
 */
export class SpatialHashGrid2D<T> {
  private readonly cellSize: number;
  private readonly invCellSize: number;
  private readonly cells = new Map<number, T[]>();
  private readonly itemStamps = new Map<T, number>();
  private queryStamp = 1;

  constructor(cellSize = 20) {
    this.cellSize = Math.max(2, cellSize);
    this.invCellSize = 1 / this.cellSize;
  }

  public clear(): void {
    this.cells.clear();
    this.itemStamps.clear();
    this.queryStamp = 1;
  }

  private hashCell(cx: number, cz: number): number {
    // 2D signed integer pairing safe up to +/- 32,768 cells (~655 km at 20m cells)
    return ((cx + 32768) << 16) ^ ((cz + 32768) & 0xffff);
  }

  public insertAabb(minX: number, minZ: number, maxX: number, maxZ: number, item: T): void {
    const cx0 = Math.floor(minX * this.invCellSize);
    const cz0 = Math.floor(minZ * this.invCellSize);
    const cx1 = Math.floor(maxX * this.invCellSize);
    const cz1 = Math.floor(maxZ * this.invCellSize);

    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const key = this.hashCell(cx, cz);
        let bucket = this.cells.get(key);
        if (!bucket) {
          bucket = [];
          this.cells.set(key, bucket);
        }
        bucket.push(item);
      }
    }
  }

  public insertPoint(x: number, z: number, radius: number, item: T): void {
    const r = Math.max(0.01, radius);
    this.insertAabb(x - r, z - r, x + r, z + r, item);
  }

  /**
   * Appends unique overlapping items into `out` after clearing `out.length = 0`.
   * Reuses stamp counters to avoid temporary Set/array allocations per frame.
   */
  public queryAabb(minX: number, minZ: number, maxX: number, maxZ: number, out: T[]): T[] {
    out.length = 0;
    const stamp = ++this.queryStamp;
    if (stamp > 0x7ffffff0) {
      this.itemStamps.clear();
      this.queryStamp = 1;
    }

    const cx0 = Math.floor(minX * this.invCellSize);
    const cz0 = Math.floor(minZ * this.invCellSize);
    const cx1 = Math.floor(maxX * this.invCellSize);
    const cz1 = Math.floor(maxZ * this.invCellSize);

    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const bucket = this.cells.get(this.hashCell(cx, cz));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const item = bucket[i];
          if (this.itemStamps.get(item) !== stamp) {
            this.itemStamps.set(item, stamp);
            out.push(item);
          }
        }
      }
    }

    return out;
  }

  public queryRadius(x: number, z: number, radius: number, out: T[]): T[] {
    const r = Math.max(0.01, radius);
    return this.queryAabb(x - r, z - r, x + r, z + r, out);
  }

  public get cellCount(): number {
    return this.cells.size;
  }
}
