'use client';

import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Calculator,
  HelpCircle,
} from 'lucide-react';
import { RnpRow } from '@/lib/types';

function MetricHint({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex items-center">
      <HelpCircle className="ml-1 h-3 w-3 text-slate-500 hover:text-sky-400" />
      <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 hidden w-56 -translate-x-1/2 rounded-lg border border-slate-700 bg-slate-950 p-2 text-[11px] font-normal leading-snug text-slate-200 shadow-xl group-hover:block">
        {text}
      </span>
    </span>
  );
}

export function RnpCalculationBar({ row }: { row: RnpRow }) {
  const clicks = Math.round((row.impressions * row.ctr) / 100);
  const carts = Math.round((clicks * row.cartConv) / 100);
  const buyouts = Math.round((row.orders * row.buyoutPct) / 100);
  const prevCtr = +(row.ctr - row.ctrDelta).toFixed(1);
  const prevCart = +(row.cartConv - row.cartConvDelta).toFixed(1);

  return (
    <div className="rounded-xl border border-sky-500/30 bg-slate-900/80 p-3.5">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
          <Calculator className="h-4 w-4" />
          <span>Детализация расчётов: {row.title} ({row.sku})</span>
        </div>
        <span className="text-[11px] text-slate-400">
          База ИИ-триггеров (7 дн. vs пред. 7 дн.)
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
        <div className="rounded-lg bg-slate-950/70 p-2.5">
          <div className="flex items-center text-[11px] text-slate-400">
            <span>1. Клики</span>
            <MetricHint text="Формула: Показы × CTR. Показывает, сколько покупателей перешли в карточку из поиска." />
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-white">{clicks}</div>
          <div className="text-[10px] text-slate-500">
            CTR: {prevCtr}% → {row.ctr}%
          </div>
        </div>

        <div className="rounded-lg bg-slate-950/70 p-2.5">
          <div className="flex items-center text-[11px] text-slate-400">
            <span>2. Корзины</span>
            <MetricHint text="Формула: Клики × CR1 (конверсия в корзину). Отражает привлекательность цены, фото и сроков доставки." />
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-white">{carts}</div>
          <div className="text-[10px] text-slate-500">
            CR1: {prevCart}% → {row.cartConv}%
          </div>
        </div>

        <div className="rounded-lg bg-slate-950/70 p-2.5">
          <div className="flex items-center text-[11px] text-slate-400">
            <span>3. Выкупы</span>
            <MetricHint text="Формула: Заказы × Процент выкупа. Сколько товара реально забрали в ПВЗ без возвратов." />
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-emerald-400">
            {buyouts} шт ({row.buyoutPct}%)
          </div>
          <div className="text-[10px] text-slate-500">
            Отказов: {row.orders - buyouts} шт
          </div>
        </div>

        <div className="rounded-lg bg-slate-950/70 p-2.5">
          <div className="flex items-center text-[11px] text-slate-400">
            <span>4. Маржа на выкуп</span>
            <MetricHint text="Формула: Чистая прибыль / Выкупы. Показывает реальный заработок с одной выкупленной единицы." />
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-sky-400">
            ~{Math.round(row.profitRub / Math.max(1, buyouts))} ₽/шт
          </div>
          <div className="flex items-center text-[10px] text-slate-500">
            <span>Порог ИИ: ±15%</span>
            <MetricHint text="Если любая метрика воронки отклоняется от нормы за 7 дней сильнее чем на 15%, ИИ-агент автоматически формирует сигнал тревоги." />
          </div>
        </div>
      </div>
    </div>
  );
}

export function RnpAiSidebar({ row }: { row: RnpRow }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
        <Sparkles className="h-4 w-4 text-violet-400" />
        <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
          ИИ-Советник (логика вывода)
        </span>
      </div>

      {row.aiAlert && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-950/70 p-2.5">
            <span className="text-xs font-medium text-slate-300">{row.title}</span>
            <span
              className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded px-2 py-0.5 text-xs font-bold ${
                row.aiAlert.severity === 'critical'
                  ? 'bg-rose-500/20 text-rose-300'
                  : row.aiAlert.severity === 'warning'
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-emerald-500/20 text-emerald-300'
              }`}
            >
              {row.aiAlert.severity === 'critical' && <AlertCircle className="h-3.5 w-3.5" />}
              {row.aiAlert.severity === 'warning' && <AlertTriangle className="h-3.5 w-3.5" />}
              {row.aiAlert.severity === 'growth' && <TrendingUp className="h-3.5 w-3.5" />}
              {row.aiAlert.metric}
            </span>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
            <div className="text-[11px] font-semibold uppercase text-slate-500">
              Факторный диагноз:
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              {row.aiAlert.diagnosis}
            </p>
          </div>

          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/15 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> План действий:
            </div>
            <p className="mt-1 text-xs leading-relaxed text-emerald-100">
              {row.aiAlert.action}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
