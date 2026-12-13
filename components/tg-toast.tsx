'use client';

import { Send, X, CheckCircle2, Ban } from 'lucide-react';

export interface TgToastData {
  skuId: string;
  skuName: string;
  nmId: string;
  mp: string;
  basePrice: number;
  spikePrice: number;
  targetPrice: number;
  profit: number;
}

export function TgToast({
  data,
  onAction,
  onClose,
}: {
  data: TgToastData | null;
  onAction: (skuId: string, action: 'lock' | 'exit') => void;
  onClose: () => void;
}) {
  if (!data) return null;

  return (
    <div className="fixed right-5 bottom-5 z-50 w-80 animate-in fade-in slide-in-from-bottom-4 duration-200">
      <div className="overflow-hidden rounded-2xl border border-sky-500/40 bg-[#17212b] shadow-2xl shadow-black/80">
        <div className="flex items-center justify-between bg-[#242f3d] px-3.5 py-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-white">
              <Send className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">MP Sentinel Bot</div>
              <div className="text-[10px] text-sky-400">Требуется действие</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-700/50 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-3 text-xs leading-relaxed text-slate-100">
          <div className="rounded-xl bg-[#182533] p-2.5 ring-1 ring-white/5">
            <div className="font-bold text-rose-400">
              🔥 Внимание: Сбой цены в акции!
            </div>
            <div className="mt-1.5 space-y-1 text-[11px]">
              <div>
                <span className="text-slate-400">Товар:</span> {data.skuName}
              </div>
              <div>
                <span className="text-slate-400">Цена {data.mp}:</span>{' '}
                <strong className="text-rose-400">{data.spikePrice} ₽</strong>{' '}
                <span className="text-slate-500">(цель {data.targetPrice} ₽)</span>
              </div>
              <div>
                <span className="text-slate-400">При откате маржа:</span>{' '}
                <span className="font-semibold text-emerald-400">+{data.profit} ₽/шт</span>
              </div>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <button
              onClick={() => onAction(data.skuId, 'lock')}
              className="flex items-center justify-center gap-1 rounded-lg bg-emerald-600 py-1.5 text-[11px] font-semibold text-white transition hover:bg-emerald-500"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Сделать {data.targetPrice} ₽
            </button>
            <button
              onClick={() => onAction(data.skuId, 'exit')}
              className="flex items-center justify-center gap-1 rounded-lg bg-[#2b5278] py-1.5 text-[11px] font-semibold text-sky-100 transition hover:bg-amber-600 hover:text-white"
            >
              <Ban className="h-3.5 w-3.5" />
              Сняться с акции
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
