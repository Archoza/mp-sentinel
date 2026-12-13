'use client';

import { useState } from 'react';
import { HelpCircle, ArrowLeftRight } from 'lucide-react';
import { UNIT_SKUS, calcNetUnit, UnitSimulatorSidebar } from './unit-simulator';

function ColHint({ text, align = 'right' }: { text: string; align?: 'left' | 'right' }) {
  return (
    <span className="group relative inline-flex items-center">
      <HelpCircle className="ml-1 h-3 w-3 text-slate-500 hover:text-sky-400" />
      <span
        className={`pointer-events-none absolute top-full z-30 mt-1.5 hidden w-52 whitespace-normal rounded-lg border border-slate-700 bg-slate-950 p-2 text-left text-[11px] font-normal normal-case leading-snug text-slate-200 shadow-xl group-hover:block ${
          align === 'left' ? 'left-0' : 'right-0'
        }`}
      >
        {text}
      </span>
    </span>
  );
}

export function UnitEconomicsModule() {
  const [selectedId, setSelectedId] = useState<string>(UNIT_SKUS[0].id);
  const [showMarginPct, setShowMarginPct] = useState<boolean>(true);

  const activeSku = UNIT_SKUS.find((s) => s.id === selectedId) || UNIT_SKUS[0];

  const totalRevenue = UNIT_SKUS.reduce((acc, s) => acc + s.price * s.monthlySales, 0);
  const totalProfit = UNIT_SKUS.reduce((acc, s) => acc + calcNetUnit(s) * s.monthlySales, 0);
  const totalMargin = Math.round((totalProfit / totalRevenue) * 100);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="flex flex-col gap-3 lg:col-span-2">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="flex items-center text-[11px] text-slate-400">
              <span>Выручка (30 дн.)</span>
              <ColHint
                align="left"
                text="Суммарный оборот по выкупам за последние 30 дней по всем товарам."
              />
            </div>
            <div className="mt-0.5 font-mono text-base font-bold text-white">
              {totalRevenue} ₽
            </div>
          </div>
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-3">
            <div className="flex items-center text-[11px] text-emerald-400">
              <span>Чистая прибыль</span>
              <ColHint
                align="left"
                text="Итоговый заработок после вычета себестоимости, комиссии МП, логистики, рекламы и налога УСН 6%."
              />
            </div>
            <div className="mt-0.5 font-mono text-base font-bold text-emerald-300">
              +{totalProfit} ₽
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="flex items-center text-[11px] text-slate-400">
              <span>Рентабельность</span>
              <ColHint text="Доля чистой прибыли в общей выручке. Нормой для селлера на WB и Ozon считается 20–30%." />
            </div>
            <div className="mt-0.5 font-mono text-base font-bold text-sky-400">
              {totalMargin}%
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60">
          <table className="w-full min-w-135 text-left text-xs">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-[10px] uppercase text-slate-400">
              <tr>
                <th className="px-3.5 py-2.5 whitespace-nowrap">Артикул</th>
                <th className="px-2.5 py-2.5 text-right whitespace-nowrap">Цена</th>
                <th className="px-2.5 py-2.5 text-right whitespace-nowrap">Себес</th>
                <th className="px-2.5 py-2.5 text-right whitespace-nowrap">
                  <span className="inline-flex items-center justify-end">
                    Расходы
                    <ColHint text="Все удержания с 1 шт: комиссия площадки + логистика + реклама + налог УСН 6%." />
                  </span>
                </th>
                <th className="px-2.5 py-2.5 text-right whitespace-nowrap">
                  <span className="inline-flex items-center justify-end gap-1">
                    <button
                      onClick={() => setShowMarginPct((v) => !v)}
                      title="Нажмите, чтобы переключить отображение маржи: % или ₽"
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded bg-slate-800/80 px-1.5 py-0.5 text-sky-300 transition hover:bg-slate-700"
                    >
                      <span>Маржа ({showMarginPct ? '%' : '₽'})</span>
                      <ArrowLeftRight className="h-2.5 w-2.5" />
                    </button>
                    <ColHint text="Кликните по заголовку для переключения % / ₽. Нормой чистой маржинальности на Ozon и WB считается 20–30%." />
                  </span>
                </th>
                <th className="px-3.5 py-2.5 text-right whitespace-nowrap">Прибыль</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {UNIT_SKUS.map((s) => {
                const tax = Math.round((s.price * s.taxPct) / 100);
                const expenses = s.mpFee + s.logistics + s.adSpendPerUnit + tax;
                const net = calcNetUnit(s);
                const marginPct = Math.round((net / s.price) * 100);
                const monthProfit = net * s.monthlySales;
                const isSelected = s.id === activeSku.id;

                return (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={`cursor-pointer transition ${
                      isSelected ? 'bg-emerald-950/30' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                          {s.mp}
                        </span>
                        <span className="font-medium text-white whitespace-nowrap">{s.name}</span>
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-500 whitespace-nowrap">
                        Продажи: {s.monthlySales} шт/мес
                      </div>
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-mono whitespace-nowrap text-slate-200">
                      {s.price} ₽
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-mono whitespace-nowrap text-slate-400">
                      {s.cogs} ₽
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-mono whitespace-nowrap text-slate-400">
                      {expenses} ₽
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-mono font-semibold whitespace-nowrap">
                      {showMarginPct ? (
                        <span
                          className={
                            marginPct >= 20 ? 'text-emerald-400' : 'text-amber-300'
                          }
                        >
                          {marginPct}%
                        </span>
                      ) : (
                        <span className="text-sky-400">+{net} ₽</span>
                      )}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono font-semibold whitespace-nowrap text-emerald-400">
                      +{monthProfit} ₽
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <UnitSimulatorSidebar activeSku={activeSku} />
    </div>
  );
}
