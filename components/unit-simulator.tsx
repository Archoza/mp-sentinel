'use client';

import { useState } from 'react';
import { Sliders, HelpCircle, Sparkles } from 'lucide-react';

export interface UnitSku {
  id: string;
  mp: 'WB' | 'OZON';
  name: string;
  price: number;
  cogs: number;
  mpFee: number;
  logistics: number;
  adSpendPerUnit: number;
  taxPct: number;
  monthlySales: number;
}

export const UNIT_SKUS: UnitSku[] = [
  {
    id: 'u-1',
    mp: 'WB',
    name: 'Органайзер акриловый XL',
    price: 335,
    cogs: 145,
    mpFee: 48,
    logistics: 30,
    adSpendPerUnit: 18,
    taxPct: 6,
    monthlySales: 1150,
  },
  {
    id: 'u-2',
    mp: 'OZON',
    name: 'Набор контейнеров 4 шт',
    price: 649,
    cogs: 310,
    mpFee: 78,
    logistics: 47,
    adSpendPerUnit: 35,
    taxPct: 6,
    monthlySales: 620,
  },
  {
    id: 'u-3',
    mp: 'WB',
    name: 'Щетка силиконовая с дозатором',
    price: 249,
    cogs: 95,
    mpFee: 36,
    logistics: 26,
    adSpendPerUnit: 14,
    taxPct: 6,
    monthlySales: 1480,
  },
];

export function calcNetUnit(s: UnitSku) {
  const tax = Math.round((s.price * s.taxPct) / 100);
  return s.price - s.cogs - s.mpFee - s.logistics - s.adSpendPerUnit - tax;
}

function Hint({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex items-center">
      <HelpCircle className="ml-1 h-3 w-3 text-slate-500 hover:text-sky-400" />
      <span className="pointer-events-none absolute bottom-full right-0 z-30 mb-1.5 hidden w-52 whitespace-normal rounded-lg border border-slate-700 bg-slate-950 p-2 text-left text-[11px] font-normal leading-snug text-slate-200 shadow-xl group-hover:block">
        {text}
      </span>
    </span>
  );
}

export function UnitSimulatorSidebar({ activeSku }: { activeSku: UnitSku }) {
  const [volumeMult, setVolumeMult] = useState<number>(1.5);
  const [priceDelta, setPriceDelta] = useState<number>(15);
  const [drrPct, setDrrPct] = useState<number>(6);

  const simPrice = activeSku.price + priceDelta;
  const simVolume = Math.round(activeSku.monthlySales * volumeMult);
  const simAdUnit = Math.round((simPrice * drrPct) / 100);
  const simTaxUnit = Math.round((simPrice * activeSku.taxPct) / 100);
  const simNetUnit =
    simPrice - activeSku.cogs - activeSku.mpFee - activeSku.logistics - simAdUnit - simTaxUnit;

  const simProfitMonth = simNetUnit * simVolume;
  const halfYearProfit = simProfitMonth * 6;
  const batchBudget = activeSku.cogs * simVolume;
  const roiPct = Math.round((simNetUnit / activeSku.cogs) * 100);

  const getAiStrategy = () => {
    if (simNetUnit <= 0) {
      return 'Убыточная модель: поднимите цену или снизьте ДРР ниже 8%, иначе масштабирование сожжёт оборотку.';
    }
    if (volumeMult >= 2 && drrPct <= 8) {
      return `Агрессивный рост (ROI ${roiPct}%): распределите партию ${simVolume} шт по 3 региональным складам (Коледино, Казань, Краснодар) для удержания индекса локализации >95%.`;
    }
    if (priceDelta > 20) {
      return `Фокус на маржу (+${simNetUnit} ₽/шт): фиксируйте цену репрайсером и реинвестируйте 30% прибыли в выкуп первой позиции по ВЧ-ключам.`;
    }
    return `Сбалансированный план: закупайте партиями по ${simVolume} шт каждые 30 дней с реинвестированием прибыли, выходя на +${halfYearProfit} ₽ за 6 мес.`;
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Стратегия и симулятор (6 мес)
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-slate-950/70 px-3 py-1.5 text-xs">
        <span className="text-slate-400">Модель: </span>
        <strong className="text-white">{activeSku.name}</strong>
      </div>

      <div className="space-y-2.5 text-xs">
        <div>
          <div className="flex justify-between text-slate-300">
            <span>Объём партии / мес</span>
            <strong className="font-mono text-emerald-400">
              ×{volumeMult} ({simVolume} шт)
            </strong>
          </div>
          <input
            type="range"
            min="1"
            max="3"
            step="0.25"
            value={volumeMult}
            onChange={(e) => setVolumeMult(Number(e.target.value))}
            className="mt-1 w-full accent-emerald-400"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300">
            <span>Цена продажи</span>
            <strong className="font-mono text-sky-400">
              {priceDelta >= 0 ? `+${priceDelta}` : priceDelta} ₽ ({simPrice} ₽)
            </strong>
          </div>
          <input
            type="range"
            min="-30"
            max="60"
            step="5"
            value={priceDelta}
            onChange={(e) => setPriceDelta(Number(e.target.value))}
            className="mt-1 w-full accent-sky-400"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300">
            <span className="flex items-center">
              Плановый ДРР
              <Hint text="Доля рекламных расходов от выручки. Показывает, сколько % съедает продвижение." />
            </span>
            <strong className="font-mono text-amber-300">{drrPct}%</strong>
          </div>
          <input
            type="range"
            min="2"
            max="20"
            step="1"
            value={drrPct}
            onChange={(e) => setDrrPct(Number(e.target.value))}
            className="mt-1 w-full accent-amber-400"
          />
        </div>
      </div>

      <div className="space-y-1 rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 text-xs">
        <div className="flex justify-between text-slate-400">
          <span>Бюджет закупки (1 мес):</span>
          <span className="font-mono font-semibold text-white">{batchBudget} ₽</span>
        </div>
        <div className="flex justify-between text-slate-400">
          <span>Прибыль за 1 месяц:</span>
          <span className="font-mono font-semibold text-sky-400">+{simProfitMonth} ₽</span>
        </div>
        <div className="flex justify-between border-t border-slate-800 pt-1">
          <span className="font-medium text-emerald-300">Прогноз за 6 месяцев:</span>
          <span className="font-mono font-bold text-emerald-400">+{halfYearProfit} ₽</span>
        </div>
      </div>

      <div className="mt-auto rounded-lg border border-violet-500/30 bg-violet-950/20 p-2.5 text-xs leading-relaxed text-violet-100">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase text-violet-300">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" /> Рекомендация ИИ-стратега:
        </div>
        {getAiStrategy()}
      </div>
    </div>
  );
}
