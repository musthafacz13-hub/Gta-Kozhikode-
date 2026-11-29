import { CheckCircle2, HandHeart, MessageCircle, X } from 'lucide-react';
import type { ActiveDialogueCardState } from '../engine/types.ts';

interface NpcDialogueBannerProps {
  dialogue: ActiveDialogueCardState;
  onAcceptFavor?: () => void;
  onCompleteFavor?: () => void;
  onDismiss?: () => void;
  onUiClick?: () => void;
}

export function NpcDialogueBanner({
  dialogue,
  onAcceptFavor,
  onCompleteFavor,
  onDismiss,
  onUiClick,
}: NpcDialogueBannerProps) {
  const offer = dialogue.favorOffer ?? null;

  return (
    <div
      role="dialog"
      aria-label={`Conversation with ${dialogue.speakerName}`}
      data-hud-control="true"
      onPointerDown={(e) => e.stopPropagation()}
      className="kl-dialogue-card kl-anim-card pointer-events-auto p-3.5 text-slate-100"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-white">{dialogue.speakerName}</div>
            <div className="flex items-center gap-1.5 truncate text-[11px] text-emerald-300">
              <span>{dialogue.speakerRole}</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300">{dialogue.districtName}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          data-hud-control="true"
          onClick={() => {
            onUiClick?.();
            onDismiss?.();
          }}
          aria-label="Close Dialogue"
          className="kl-btn-tactile flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-slate-900 text-slate-300 hover:bg-slate-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2.5 rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-xs leading-relaxed text-slate-200">
        {dialogue.message}
      </p>

      {dialogue.canCompleteActiveFavor ? (
        <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            data-hud-control="true"
            onClick={() => {
              onUiClick?.();
              onCompleteFavor?.();
            }}
            className="kl-btn-tactile flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-500 px-4 text-xs font-extrabold text-slate-950 hover:bg-emerald-400"
          >
            <CheckCircle2 className="h-4 w-4" strokeWidth={2.2} />
            <span>Complete Favour</span>
          </button>
        </div>
      ) : offer ? (
        <div className="mt-3 space-y-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-amber-200">{offer.requiredItemLabel}</span>
            <span className="kl-tabular font-mono-tabular font-extrabold text-emerald-300">
              +₹{offer.rewardInr}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              data-hud-control="true"
              onClick={() => {
                onUiClick?.();
                onDismiss?.();
              }}
              className="kl-btn-tactile flex min-h-[44px] items-center rounded-xl border border-white/15 bg-slate-900 px-3.5 text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              Maybe Later
            </button>
            <button
              type="button"
              data-hud-control="true"
              onClick={() => {
                onUiClick?.();
                onAcceptFavor?.();
              }}
              className="kl-btn-tactile flex min-h-[44px] items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-extrabold text-slate-950 hover:bg-amber-400"
            >
              <HandHeart className="h-4 w-4" strokeWidth={2.2} />
              <span>Help Out (+₹{offer.rewardInr})</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            data-hud-control="true"
            onClick={() => {
              onUiClick?.();
              onDismiss?.();
            }}
            className="kl-btn-tactile flex min-h-[44px] items-center rounded-xl border border-white/15 bg-slate-900 px-4 text-xs font-semibold text-slate-200 hover:bg-slate-800"
          >
            See You Around
          </button>
        </div>
      )}
    </div>
  );
}
