'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { RnpRow } from '@/lib/types';
import { RnpCalculationBar, RnpAiSidebar } from './rnp-details';

export function RnpModule({ rows }: { rows: RnpRow[] }) {
  const [selectedId, setSelectedId] = useState<string>(rows[1]?.id || rows[0]?.id);
  const activeRow = rows.find((r) => r.id === selectedId) || rows[0];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="flex flex-col gap-3 lg:col-span-2">
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-[10px] uppercase text-slate-400">
              <tr>
                <th className="px-3.5 py-2.5">Артикул / МП</th>
                <th className="px-3 py-2.5 text-right">Показы</th>
                <th className="px-3 py-2.5 text-right">CTR</th>
                <th className="px-3 py-2.5 text-right">В корзину</th>
                <th className="px-3 py-2.5 text-right">Заказы</th>
                <th className="px-3.5 py-2.5 text-right">Прибыль</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {rows.map((row) => {
                const isSelected = row.id === activeRow.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`cursor-pointer transition ${
                      isSelected ? 'bg-sky-950/40' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <ChevronRight
                          className={`h-3.5 w-3.5 transition-transform ${
                            isSelected ? 'rotate-90 text-sky-400' : 'text-slate-600'
                          }`}
                        />
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                          {row.mp}
                        </span>
                        <span className="font-medium text-white">{row.title}</span>
                      </div>
                      <div className="ml-5 font-mono text-[10px] text-slate-500">{row.sku}</div>
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-xs text-slate-200">
                      {row.impressions.toLocaleString('ru-RU')}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono">
                      <div className="text-xs font-semibold text-white">{row.ctr}%</div>
                      <div
                        className={`text-[10px] ${
                          row.ctrDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {row.ctrDelta >= 0 ? `+${row.ctrDelta}%` : `${row.ctrDelta}%`}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono">
                      <div className="text-xs font-semibold text-white">{row.cartConv}%</div>
                      <div
                        className={`text-[10px] ${
                          row.cartConvDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {row.cartConvDelta >= 0
                          ? `+${row.cartConvDelta}%`
                          : `${row.cartConvDelta}%`}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-xs font-semibold text-white">
                      {row.orders} шт
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono text-xs font-semibold text-emerald-400">
                      +{row.profitRub.toLocaleString('ru-RU')} ₽
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <RnpCalculationBar row={activeRow} />
      </div>

      <RnpAiSidebar row={activeRow} />
    </div>
  );
}
