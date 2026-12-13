'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Table2,
  Radar,
  Wallet,
  Play,
  Terminal,
  BookOpen,
} from 'lucide-react';

type Tab = 'repricer' | 'rnp' | 'detective' | 'unit';

const SLIDES = [
  {
    badge: 'Кейс 1 • Защита цены',
    title: 'Ловушка авто-акций: удержание 335 ₽',
    pain: 'Маркетплейсы в одностороннем порядке запускают акции без уведомления селлеров, сами меняют цены и загоняют карточки в прямой убыток или вне рынка.',
    solution: 'Воркер отслеживает API каждые 60 сек, фиксирует сбой и даёт мгновенное управление через Telegram.',
    metric: 'Экономия: 35000 – 150000 ₽/мес',
    targetTab: 'repricer' as Tab,
    btnText: 'Проверить в симуляторе',
    icon: ShieldCheck,
  },
  {
    badge: 'Кейс 2 • Авто-РНП',
    title: 'Авто-таблицы РНП + ИИ-советник',
    pain: 'Ручной сбор Excel съедает 2 часа в день, а просадку CTR или остатков замечают слишком поздно.',
    solution: 'Система сама тянет воронку по API, показывает расчёт каждого шага и выдаёт план действий.',
    metric: 'Экономия: ~40 ч работы менеджеров',
    targetTab: 'rnp' as Tab,
    btnText: 'Открыть Авто-РНП',
    icon: Table2,
  },
  {
    badge: 'Кейс 3 • Анализ конкурентов',
    title: 'Кейс «ватных палочек»: 5 причин взлёта',
    pain: 'Реклама и SEO не дают эффекта, а через 2 месяца продажи внезапно растут сами без понятной причины.',
    solution: 'Анализатор ниши связывает ваши заказы с обнулением остатков лидеров, индексом локализации и СПП.',
    metric: 'Результат: Анализ причин продаж',
    targetTab: 'detective' as Tab,
    btnText: 'Открыть анализ ниши',
    icon: Radar,
  },
  {
    badge: 'Кейс 4 • Юнит-экономика и прибыль',
    title: 'Отчёт о чистой прибыли и ИИ-стратег на 6 месяцев',
    pain: 'При масштабировании сложно заранее просчитать бюджет партии, влияние рекламы и чистую прибыль на полгода вперёд.',
    solution: 'Калькулятор юнит-экономики с симулятором закупок и ИИ-рекомендациями по распределению складов.',
    metric: 'Рекомендации по стратегии развития',
    targetTab: 'unit' as Tab,
    btnText: 'Открыть юнит-экономику',
    icon: Wallet,
  },
];

export function PitchModal({
  open,
  onClose,
  onJumpToTab,
}: {
  open: boolean;
  onClose: () => void;
  onJumpToTab: (tab: Tab) => void;
}) {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const touchRef = useRef({ x: 0, y: 0, last: 0 });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const slide = SLIDES[step];
  const Icon = slide.icon;

  const handleTry = () => {
    onJumpToTab(slide.targetTab);
    onClose();
  };

  /**
   * Tap-хелпер для iOS 12 Safari (iPhone 6).
   *
   * На iOS 12 внутри `position: fixed` + `overflow-y: auto` обычный `click`
   * по <button> часто «съедается» как скролл. Поэтому:
   * - на touchend с малым смещением (< 10px) вызываем fn() вручную;
   * - preventDefault() на touchend гасит синтетический click,
   *   чтобы не было двойного срабатывания;
   * - если всё-таки click «протёк» — блокируем его через метку времени
   *   (страховка на редких сборках WebKit, где preventDefault не работает);
   * - на десктопе touchend не срабатывает вовсе — работает обычный onClick.
   *
   * Если touchend был скроллом (dx/dy >= 10), мы всё равно ставим метку
   * времени, чтобы «протёкший» после скролла click не сработал.
   */
  const tap = (fn: () => void) => ({
    onClick: () => {
      if (Date.now() - touchRef.current.last < 400) return;
      fn();
    },
    onTouchStart: (e: React.TouchEvent<HTMLButtonElement>) => {
      touchRef.current.x = e.touches[0].clientX;
      touchRef.current.y = e.touches[0].clientY;
    },
    onTouchEnd: (e: React.TouchEvent<HTMLButtonElement>) => {
      const dx = Math.abs(e.changedTouches[0].clientX - touchRef.current.x);
      const dy = Math.abs(e.changedTouches[0].clientY - touchRef.current.y);
      touchRef.current.last = Date.now();
      if (dx < 10 && dy < 10) {
        e.preventDefault();
        fn();
      }
    },
  });

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
        backgroundColor: 'rgba(0, 0, 0, 0.88)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        overflowY: 'auto',
      }}
    >
      <div
        style={{ position: 'relative', zIndex: 100000, margin: 'auto' }}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-3">
          <span className="text-xs font-semibold text-slate-300">
            {started
              ? `${slide.badge} (${step + 1}/${SLIDES.length})`
              : 'MP Sentinel • Обзор системы'}
          </span>
          <button
            type="button"
            {...tap(onClose)}
            className="rounded-lg p-1.5 text-slate-400 active:bg-slate-700 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!started ? (
          <div className="p-4 sm:p-5">
            <h2 className="text-base font-bold text-white">
              Добро пожаловать в интерактивный стенд MP Sentinel
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Прототип собран на реальных схемах WB Open API и Ozon Seller API
              под 4 ключевые задачи: защита маржи в акциях, Авто-РНП, анализ
              конкурентов и ИИ-стратегия масштабирования.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                {...tap(() => {
                  setStep(0);
                  setStarted(true);
                })}
                className="flex flex-col items-start gap-1.5 rounded-xl border border-emerald-500/50 bg-emerald-950/30 p-3.5 text-left active:bg-emerald-900/50 hover:bg-emerald-950/40"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <BookOpen className="h-4 w-4" /> Открыть гайд (1 мин)
                </div>
                <span className="text-xs text-slate-400">
                  4 коротких слайда с разбором кейсов и быстрым переходом
                </span>
              </button>

              <button
                type="button"
                {...tap(onClose)}
                className="flex flex-col items-start gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 p-3.5 text-left active:bg-slate-700 hover:bg-slate-800"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Terminal className="h-4 w-4 text-sky-400" /> Сразу в меню
                  стенда
                </div>
                <span className="text-xs text-slate-400">
                  Самостоятельно покликать все 4 вкладки и симуляторы
                </span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="p-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-emerald-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-bold text-white">{slide.title}</h2>
              </div>

              <div className="mt-3 space-y-2 text-xs leading-snug">
                <div className="rounded-lg border border-rose-500/20 bg-rose-950/15 px-3 py-2">
                  <span className="font-semibold text-rose-400">Боль: </span>
                  <span className="text-slate-200">{slide.pain}</span>
                </div>
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/15 px-3 py-2">
                  <span className="font-semibold text-emerald-400">
                    Решение:{' '}
                  </span>
                  <span className="text-slate-200">{slide.solution}</span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-lg bg-slate-950 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-sky-300">
                  {slide.metric}
                </span>
                <button
                  type="button"
                  {...tap(handleTry)}
                  className="flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-bold text-slate-950 active:bg-emerald-300 hover:bg-emerald-400"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {slide.btnText}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950 px-4 py-2.5">
              <button
                type="button"
                {...tap(() =>
                  step === 0 ? setStarted(false) : setStep((s) => s - 1)
                )}
                className="flex items-center gap-1 py-1 text-xs text-slate-400 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />{' '}
                {step === 0 ? 'В начало' : 'Назад'}
              </button>

              <div className="flex gap-1.5">
                {SLIDES.map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    {...tap(() => setStep(i))}
                    className={`h-2 rounded-full transition-all ${
                      i === step ? 'w-5 bg-emerald-400' : 'w-2 bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              {step < SLIDES.length - 1 ? (
                <button
                  type="button"
                  {...tap(() => setStep((s) => s + 1))}
                  className="flex items-center gap-1 rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-white active:bg-slate-600 hover:bg-slate-700"
                >
                  Далее <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  {...tap(onClose)}
                  className="rounded-md bg-emerald-500/20 px-3 py-1.5 text-xs font-medium text-emerald-300"
                >
                  Готово
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}