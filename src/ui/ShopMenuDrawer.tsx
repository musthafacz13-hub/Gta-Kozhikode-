import { Coffee, Cookie, Store, UtensilsCrossed, Wallet, X } from 'lucide-react';
import type { ActiveShopMenuState, ShopMenuItem } from '../engine/types.ts';

interface ShopMenuDrawerProps {
  menu: ActiveShopMenuState;
  walletBalanceInr: number;
  onPurchaseItem?: (sourceId: string, itemId: string) => { ok: boolean; reason: string } | void;
  onClose?: () => void;
  onUiClick?: () => void;
}

function renderItemIcon(category: ShopMenuItem['category']) {
  switch (category) {
    case 'tea':
    case 'drink':
      return <Coffee className="h-4 w-4 text-amber-300" strokeWidth={2.1} />;
    case 'sweet':
    case 'snack':
      return <Cookie className="h-4 w-4 text-orange-300" strokeWidth={2.1} />;
    case 'meal':
    default:
      return <UtensilsCrossed className="h-4 w-4 text-emerald-300" strokeWidth={2.1} />;
  }
}

export function ShopMenuDrawer({
  menu,
  walletBalanceInr,
  onPurchaseItem,
  onClose,
  onUiClick,
}: ShopMenuDrawerProps) {
  return (
    <div
      role="dialog"
      aria-label={`${menu.name} Menu`}
      data-hud-control="true"
      onPointerDown={(e) => e.stopPropagation()}
      className="kl-shop-drawer kl-anim-card pointer-events-auto flex flex-col overflow-hidden text-slate-100"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-slate-950/60 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/15 text-amber-300">
            <Store className="h-4 w-4" strokeWidth={2.2} />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-white">{menu.name}</div>
            <div className="flex items-center gap-1.5 truncate text-[11px] text-amber-300">
              <span>{menu.malayalamName}</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300">{menu.areaLabel}</span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="kl-tabular flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono-tabular text-xs font-bold text-emerald-200">
            <Wallet className="h-3.5 w-3.5 text-emerald-300" />
            <span>₹{walletBalanceInr}</span>
          </div>
          <button
            type="button"
            data-hud-control="true"
            onClick={() => {
              onUiClick?.();
              onClose?.();
            }}
            aria-label="Close Shop Menu"
            className="kl-btn-tactile flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-slate-900 text-slate-200 hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="kl-scroll min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
        {menu.items.map((item) => {
          const canAfford = walletBalanceInr >= item.priceInr;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/75 px-3 py-2.5"
            >
              <div className="flex min-w-0 items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/90">
                  {renderItemIcon(item.category)}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-white">{item.name}</div>
                  <div className="truncate text-[10px] text-amber-300">{item.malayalamName}</div>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-400">
                    {item.satisfactionNote}
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-hud-control="true"
                disabled={!canAfford}
                onClick={() => {
                  onUiClick?.();
                  onPurchaseItem?.(menu.sourceId, item.id);
                }}
                aria-label={`Order ${item.name} for ₹${item.priceInr}`}
                className="kl-btn-tactile kl-tabular flex min-h-[44px] shrink-0 flex-col items-center justify-center rounded-xl bg-amber-500 px-3 py-1.5 font-mono-tabular text-xs font-extrabold text-slate-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:border disabled:border-white/10 disabled:bg-slate-800 disabled:text-slate-400"
              >
                <span>{canAfford ? 'Order & Enjoy' : `Need ₹${item.priceInr}`}</span>
                <span className="text-[10px] font-bold opacity-90">₹{item.priceInr}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
