'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  Table2,
  Radar,
  Wallet,
  Activity,
  Presentation,
  Info,
  RefreshCw,
} from 'lucide-react';
import { RNP_DATA } from '@/lib/mock-data';
import { RepricerModule } from '@/components/repricer-module';
import { RnpModule } from '@/components/rnp-module';
import { DetectiveModule } from '@/components/detective-module';
import { UnitEconomicsModule } from '@/components/unit-economics-module';
import { PitchModal } from '@/components/pitch-modal';

type Tab = 'repricer' | 'rnp' | 'detective' | 'unit';

const TAB_HINTS: Record<Tab, string> = {
  repricer:
    'Интерактив: выберите режим сбоя (400 ₽ или в минус 200 ₽) и нажмите «Симуляция». Воркер зафиксирует сбой и отправит пуш в Telegram.',
  rnp:
    'Интерактив: кликайте по строкам таблицы — снизу обновится математика воронки, а справа ИИ-советник даст диагноз.',
  detective:
    'Интерактив (разбор кейса «Ватные палочки»): переключайте 5 гипотез справа — график и таблица «Месяц назад vs Сейчас» перестроятся под фактор.',
  unit:
    'Интерактив: кликните по любому товару в отчёте о прибыли и двигайте ползунки масштабирования справа для расчёта стратегии на 6 месяцев.',
};

export default function SentinelDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('repricer');
  const [isPitchOpen, setIsPitchOpen] = useState<boolean>(true);
  const [rnpRows, setRnpRows] = useState(RNP_DATA);
  const [syncing, setSyncing] = useState(false);

  const handleSyncRnp = () => {
    setSyncing(true);
    setTimeout(() => {
      setRnpRows((prev) =>
        prev.map((r) => ({
          ...r,
          impressions: r.impressions + Math.floor(Math.random() * 450 + 120),
          orders: r.orders + Math.floor(Math.random() * 4 + 1),
        }))
      );
      setSyncing(false);
    }, 450);
  };

  return (
    <>
      <div
        className={`mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-5 sm:px-6 ${
          isPitchOpen ? 'pointer-events-none hidden lg:flex lg:opacity-25' : ''
        }`}
      >
        <header className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/40">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">
                MP SENTINEL{' '}
                <span className="text-xs font-normal text-emerald-400">
                  Interactive Demo
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Защита маржи, Авто-РНП, анализ конкурентов и чистая прибыль (WB + Ozon)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPitchOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-violet-500/20 px-3.5 py-2 text-xs font-semibold text-violet-200 ring-1 ring-violet-500/40 transition hover:bg-violet-500/30"
          >
            <Presentation className="h-4 w-4 text-violet-400" />
            Гайд по кейсам
          </button>
        </header>

        <nav className="mb-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('repricer')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'repricer'
                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/50'
                : 'bg-slate-900/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            1. Защита цен и Анти-акции
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('rnp')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'rnp'
                ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/50'
                : 'bg-slate-900/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Table2 className="h-4 w-4" />
            2. Авто-РНП + ИИ-Советник
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('detective')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'detective'
                ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/50'
                : 'bg-slate-900/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Radar className="h-4 w-4" />
            3. Анализ ниши и конкурентов
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('unit')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'unit'
                ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/50'
                : 'bg-slate-900/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Wallet className="h-4 w-4" />
            4. Юнит-экономика и прибыль
          </button>
        </nav>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0 text-sky-400" />
            <span>{TAB_HINTS[activeTab]}</span>
          </div>

          {activeTab === 'rnp' && (
            <button
              type="button"
              onClick={handleSyncRnp}
              disabled={syncing}
              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-300 ring-1 ring-sky-500/40 hover:bg-sky-500/30"
            >
              <RefreshCw className={`h-3 w-3 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Выгрузка...' : 'Обновить из API'}
            </button>
          )}
        </div>

        <main className="flex-1">
          {activeTab === 'repricer' && <RepricerModule />}
          {activeTab === 'rnp' && <RnpModule rows={rnpRows} />}
          {activeTab === 'detective' && <DetectiveModule />}
          {activeTab === 'unit' && <UnitEconomicsModule />}
        </main>
      </div>

      <PitchModal
        open={isPitchOpen}
        onClose={() => setIsPitchOpen(false)}
        onJumpToTab={(tab) => setActiveTab(tab)}
      />
    </>
  );
}
