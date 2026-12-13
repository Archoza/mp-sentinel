'use client';

import { useState } from 'react';
import { Search, TrendingUp, PackageX, Layers, HelpCircle } from 'lucide-react';
import { DETECTIVE_SCENARIOS } from './detective-scenarios';

function Hint({ text, align = 'right' }: { text: string; align?: 'left' | 'right' }) {
  return (
    <span className="group relative inline-flex items-center">
      <HelpCircle className="ml-1 h-3.5 w-3.5 text-slate-500 hover:text-sky-400" />
      <span
        className={`pointer-events-none absolute bottom-full z-30 mb-1.5 hidden w-52 whitespace-normal rounded-lg border border-slate-700 bg-slate-950 p-2 text-left text-[11px] font-normal leading-snug text-slate-200 shadow-xl group-hover:block ${
          align === 'left' ? 'left-0' : 'right-0'
        }`}
      >
        {text}
      </span>
    </span>
  );
}

export function DetectiveModule() {
  const [activeIdx, setActiveIdx] = useState<number>(5);
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);

  const scenario = DETECTIVE_SCENARIOS[scenarioIdx];
  const data = scenario.points;
  const activePoint = data[activeIdx] || data[data.length - 1];

  const width = 640;
  const height = 175;
  const padX = 36;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const getX = (i: number) => padX + (i / (data.length - 1)) * innerW;
  const getSalesY = (val: number) => height - padY - (val / 180) * innerH;
  const getFactorY = (val: number) => height - padY - (val / 100) * innerH;

  const salesPoints = data.map((d, i) => `${getX(i)},${getSalesY(d.sales)}`).join(' ');
  const factorPoints = data.map((d, i) => `${getX(i)},${getFactorY(d.factorValue)}`).join(' ');
  const factor2Points = data.map((d, i) => `${getX(i)},${getFactorY(d.factor2Value)}`).join(' ');

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Анализ ниши и конкурентов • Кейс «Ватные палочки»
            </h2>
            <p className="text-xs text-slate-400">
              Переключайте 5 факторов справа — график и таблица перестроятся под выбранную причину
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Заказы/день
            </span>
            <span className="flex items-center gap-1 text-rose-400">
              <span className="h-2 w-2 rounded-full bg-rose-400" /> {scenario.factorLegend}
              <Hint text={scenario.factorHint} />
            </span>
            <span className="flex items-center gap-1 text-sky-400">
              <span className="h-2 w-2 rounded-full bg-sky-400" /> {scenario.factor2Legend}
              <Hint text={scenario.factor2Hint} />
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-2">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            {[0, 0.5, 1].map((step) => (
              <line
                key={step}
                x1={padX}
                y1={padY + step * innerH}
                x2={width - padX}
                y2={padY + step * innerH}
                stroke="#1e293b"
                strokeDasharray="4 4"
              />
            ))}
            <polyline fill="none" stroke="#fb7185" strokeWidth="2" strokeDasharray="5 4" points={factorPoints} />
            <polyline fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" points={factor2Points} />
            <polyline fill="none" stroke="#34d399" strokeWidth="3" points={salesPoints} />
            {data.map((d, i) => {
              const cx = getX(i);
              const cy = getSalesY(d.sales);
              const isSelected = i === activeIdx;
              return (
                <g key={d.date} onClick={() => setActiveIdx(i)} className="cursor-pointer">
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6.5 : 4}
                    fill={isSelected ? '#10b981' : '#0f172a'}
                    stroke="#34d399"
                    strokeWidth="2"
                  />
                  <text x={cx} y={height - 5} textAnchor="middle" className="fill-slate-400 font-mono text-[10px]">
                    {d.date}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/60">
          <table className="w-full min-w-120 text-left text-xs">
            <thead className="border-b border-slate-800 text-[10px] uppercase text-slate-400">
              <tr>
                <th className="px-3 py-2 whitespace-nowrap">Метрика / Фактор</th>
                <th className="px-3 py-2 whitespace-nowrap">Месяц назад</th>
                <th className="px-3 py-2 whitespace-nowrap">Сейчас</th>
                <th className="px-3 py-2 text-right whitespace-nowrap">Сдвиг</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {scenario.table.map((row) => (
                <tr key={row.name}>
                  <td className="px-3 py-2 font-medium whitespace-nowrap text-slate-200">
                    <span className="inline-flex items-center">
                      {row.name}
                      <Hint align="left" text={row.hint} />
                    </span>
                  </td>
                  <td className="px-3 py-2 font-mono whitespace-nowrap text-slate-400">{row.prev}</td>
                  <td className="px-3 py-2 font-mono font-semibold whitespace-nowrap text-white">{row.now}</td>
                  <td className="px-3 py-2 text-right font-mono font-bold whitespace-nowrap text-emerald-400">
                    {row.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <Search className="h-4 w-4 text-amber-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            5 причин взлёта органики
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          {DETECTIVE_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => setScenarioIdx(idx)}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                scenarioIdx === idx
                  ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-500/40'
                  : 'bg-slate-950/50 text-slate-400 hover:bg-slate-800'
              }`}
            >
              <Layers className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>{sc.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-200">
          <div className="mb-1 flex items-center gap-1.5 font-semibold text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" /> Механика срабатывания:
          </div>
          {scenario.summary}
        </div>

        <div className="mt-auto rounded-lg border border-amber-500/25 bg-amber-950/15 p-2.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-amber-300">
            <PackageX className="h-3.5 w-3.5" /> Точка среза ({activePoint.date}):
          </div>
          <p className="mt-0.5 text-slate-300">
            Заказы: <strong>{activePoint.sales} шт/д</strong> • {scenario.factorLegend}:{' '}
            <strong>{activePoint.rawLabel}</strong> • {scenario.factor2Legend}:{' '}
            <strong>{activePoint.rawLabel2}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
