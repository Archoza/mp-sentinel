'use client';

import { Zap, Shield, ShieldOff, HelpCircle, CheckCircle2 } from 'lucide-react';
import { RepricerSku } from '@/lib/types';

export type SpikeMode = 'overprice' | 'dumping';

function MetricHint({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex items-center">
      <HelpCircle className="ml-1 h-3.5 w-3.5 text-slate-500 hover:text-sky-400" />
      <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 hidden w-56 -translate-x-1/2 rounded-lg border border-slate-700 bg-slate-950 p-2 text-[11px] font-normal leading-snug text-slate-200 shadow-xl group-hover:block">
        {text}
      </span>
    </span>
  );
}

interface RepricerCardProps {
  sku: RepricerSku;
  mode: SpikeMode;
  isRemoved: boolean;
  onToggleProtection: (id: string) => void;
  onChangeMode: (id: string, mode: SpikeMode) => void;
  onSimulate: (sku: RepricerSku) => void;
}

export function RepricerCard({
  sku,
  mode,
  isRemoved,
  onToggleProtection,
  onChangeMode,
  onSimulate,
}: RepricerCardProps) {
  const netProfit = sku.currentPrice - sku.costPrice - sku.logistics;
  const marginPct = Math.round((netProfit / sku.currentPrice) * 100);
  const isSpiked = sku.currentPrice !== sku.targetPrice;
  const dailyLoss =
    netProfit < 0
      ? Math.abs(netProfit) * 35
      : (sku.targetPrice - sku.costPrice - sku.logistics) * 35;

  return (
    <div
      className={`rounded-xl border p-3.5 transition-all ${
        isSpiked
          ? 'border-rose-500/70 bg-rose-950/25'
          : isRemoved
          ? 'border-slate-700/50 bg-slate-900/25 opacity-60 grayscale'
          : 'border-slate-800 bg-slate-900/60'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="shrink-0 rounded bg-slate-800 px-2 py-0.5 text-xs font-bold text-slate-200">
            {sku.mp}
          </span>
          <span className="shrink-0 font-mono text-xs text-slate-400">#{sku.nmId}</span>
          <h3 className="truncate text-sm font-semibold text-white">{sku.name}</h3>
          {isRemoved && (
            <span className="flex shrink-0 items-center gap-1 rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-300 ring-1 ring-slate-600">
              <CheckCircle2 className="h-3 w-3" /> Снят с акции
            </span>
          )}
        </div>

        <button
          onClick={() => onToggleProtection(sku.id)}
          className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${
            sku.protected
              ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40'
              : 'bg-slate-800 text-slate-400'
          }`}
        >
          {sku.protected ? <Shield className="h-3.5 w-3.5" /> : <ShieldOff className="h-3.5 w-3.5" />}
          {sku.protected ? 'Защита ВКЛ' : 'Защита ВЫКЛ'}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-lg bg-slate-950/70 p-3 sm:grid-cols-4">
        <div>
          <div className="flex items-center text-[11px] text-slate-400">
            База / Сбой
            <MetricHint text="Цена до акций и цена при сбое авто-акции маркетплейса." />
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-slate-200">
            {sku.basePrice} → <span className="text-rose-400">{sku.promoSpikePrice} ₽</span>
          </div>
        </div>

        <div>
          <div className="flex items-center text-[11px] text-slate-400">
            Целевая цена
            <MetricHint text="Целевая цена витрины, которую удерживает репрайсер." />
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-emerald-400">
            {sku.targetPrice} ₽
          </div>
        </div>

        <div>
          <div className="flex items-center text-[11px] text-slate-400">
            На витрине
            <MetricHint text="Текущая цена товара на маркетплейсе." />
          </div>
          <div className={`mt-0.5 font-mono text-sm font-bold ${isSpiked ? 'text-rose-400' : 'text-white'}`}>
            {sku.currentPrice} ₽
          </div>
        </div>

        <div>
          <div className="flex items-center text-[11px] text-slate-400">
            {isSpiked ? 'Убыток при акции' : 'Чистая прибыль'}
            <MetricHint text={`Формула: Цена (${sku.currentPrice}₽) − Себес (${sku.costPrice}₽) − Лог+Ком (${sku.logistics}₽)`} />
          </div>
          {isSpiked ? (
            <div className="mt-0.5 font-mono text-sm font-bold text-rose-400">
              {netProfit < 0
                ? `${netProfit} ₽/шт (−${dailyLoss} ₽/д)`
                : `−${dailyLoss} ₽/д (вне рынка)`}
            </div>
          ) : (
            <div className="mt-0.5 font-mono text-sm font-bold text-sky-400">
              +{netProfit} ₽ <span className="text-xs font-normal text-slate-400">({marginPct}%)</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs font-normal text-slate-400">
          <span>Себес: <span className="text-slate-300">{sku.costPrice} ₽</span></span>
          <span>Лог+Ком: <span className="text-slate-300">{sku.logistics} ₽</span></span>
          <span>СПП: <span className="text-slate-300">{sku.sppPct}%</span></span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-slate-950 p-0.5 text-[11px] ring-1 ring-slate-800">
            <button
              onClick={() => onChangeMode(sku.id, 'overprice')}
              className={`rounded-md px-2 py-1 font-medium transition ${
                mode === 'overprice' ? 'bg-slate-800 text-amber-300' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Скачок {sku.promoSpikePrice}₽
            </button>
            <button
              onClick={() => onChangeMode(sku.id, 'dumping')}
              className={`rounded-md px-2 py-1 font-medium transition ${
                mode === 'dumping' ? 'bg-rose-950/80 text-rose-300' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              В минус {sku.basePrice}₽
            </button>
          </div>

          <button
            onClick={() => onSimulate(sku)}
            className="flex items-center gap-1 rounded-lg bg-amber-500/20 px-2.5 py-1.5 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/40 hover:bg-amber-500/30"
          >
            <Zap className="h-3.5 w-3.5" />
            Симуляция
          </button>
        </div>
      </div>
    </div>
  );
}
