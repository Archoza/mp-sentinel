export interface ScenarioPoint {
  date: string;
  sales: number;
  factorValue: number;
  factor2Value: number;
  rawLabel: string;
  rawLabel2: string;
}

export interface DetectiveScenario {
  id: string;
  label: string;
  factorLegend: string;
  factorHint: string;
  factor2Legend: string;
  factor2Hint: string;
  summary: string;
  points: ScenarioPoint[];
  table: { name: string; hint: string; prev: string; now: string; delta: string }[];
}

export const DETECTIVE_SCENARIOS: DetectiveScenario[] = [
  {
    id: 'oos',
    label: '1. Out-of-Stock лидеров ниши',
    factorLegend: 'Остаток Топ-1',
    factorHint: 'Товарный остаток главного лидера ниши на складах WB/Ozon.',
    factor2Legend: 'Остаток Топ-2',
    factor2Hint: 'Товарный остаток второго крупного конкурента в категории.',
    summary:
      '2 лидера ниши держали 82% трафика с остатком 14500 и 9200 шт. В декабре оба обнулили склады — алгоритм поднял вашу карточку в Топ-3.',
    points: [
      { date: '01.10', sales: 12, factorValue: 95, factor2Value: 64, rawLabel: '14500 шт', rawLabel2: '9200 шт' },
      { date: '15.10', sales: 14, factorValue: 88, factor2Value: 60, rawLabel: '13100 шт', rawLabel2: '8800 шт' },
      { date: '01.11', sales: 11, factorValue: 76, factor2Value: 54, rawLabel: '11400 шт', rawLabel2: '7900 шт' },
      { date: '15.11', sales: 15, factorValue: 42, factor2Value: 42, rawLabel: '6200 шт', rawLabel2: '6100 шт' },
      { date: '01.12', sales: 24, factorValue: 10, factor2Value: 29, rawLabel: '1100 шт', rawLabel2: '4300 шт' },
      { date: '15.12', sales: 88, factorValue: 0, factor2Value: 6, rawLabel: '0 шт (OOS)', rawLabel2: '900 шт' },
      { date: '01.01', sales: 145, factorValue: 0, factor2Value: 0, rawLabel: '0 шт (OOS)', rawLabel2: '0 шт (OOS)' },
      { date: '15.01', sales: 168, factorValue: 2, factor2Value: 0, rawLabel: '200 шт', rawLabel2: '0 шт (OOS)' },
    ],
    table: [
      { name: 'Ваша карточка', hint: 'Среднесуточные заказы и позиция в выдаче по главному запросу.', prev: '14 шт/день (18 место)', now: '168 шт/день (Топ-3)', delta: '+1100%' },
      { name: 'Конкурент №1', hint: 'Остаток на складах главного монополиста ниши.', prev: '14500 шт', now: '0 шт (OOS)', delta: '-100%' },
      { name: 'Конкурент №2', hint: 'Остаток второго по объёму продавца в категории.', prev: '9200 шт', now: '0 шт (OOS)', delta: '-100%' },
    ],
  },
  {
    id: 'geo',
    label: '2. Индекс локализации и склады',
    factorLegend: 'Доставка Ваша',
    factorHint: 'Среднее время доставки вашей карточки до клиента в часах.',
    factor2Legend: 'Доставка Топ-1',
    factor2Hint: 'Время доставки лидера ниши после вымывания его региональных складов.',
    summary:
      'Ваша поставка попала в региональный хаб, а у конкурента закончился локальный запас. Ваша доставка упала с 54 ч до 19 ч, у лидера выросла до 48 ч.',
    points: [
      { date: '01.10', sales: 15, factorValue: 90, factor2Value: 32, rawLabel: '54 ч', rawLabel2: '20 ч' },
      { date: '15.10', sales: 16, factorValue: 88, factor2Value: 34, rawLabel: '52 ч', rawLabel2: '21 ч' },
      { date: '01.11', sales: 18, factorValue: 85, factor2Value: 38, rawLabel: '50 ч', rawLabel2: '24 ч' },
      { date: '15.11', sales: 22, factorValue: 60, factor2Value: 52, rawLabel: '36 ч', rawLabel2: '32 ч' },
      { date: '01.12', sales: 64, factorValue: 32, factor2Value: 74, rawLabel: '21 ч', rawLabel2: '45 ч' },
      { date: '15.12', sales: 112, factorValue: 28, factor2Value: 80, rawLabel: '19 ч', rawLabel2: '48 ч' },
      { date: '01.01', sales: 138, factorValue: 28, factor2Value: 82, rawLabel: '19 ч', rawLabel2: '49 ч' },
      { date: '15.01', sales: 154, factorValue: 26, factor2Value: 85, rawLabel: '18 ч', rawLabel2: '51 ч' },
    ],
    table: [
      { name: 'Ваша доставка / ИЛ', hint: 'Срок доставки до клиента и индекс локализации.', prev: '54 ч (ИЛ 68%)', now: '19 ч (ИЛ 96%)', delta: '-35 ч' },
      { name: 'Доставка Конкурента №1', hint: 'У лидера вымылся региональный склад, заказы поехали из центра.', prev: '20 часов', now: '48 часов', delta: '+28 ч' },
      { name: 'Органика в регионе', hint: 'Количество бесплатных показов без рекламы в регионе отгрузки.', prev: '1200 / день', now: '14800 / день', delta: '+1133%' },
    ],
  },
  {
    id: 'algo',
    label: '3. Выход из «песочницы» алгоритма',
    factorLegend: 'Ваш ДРР (%)',
    factorHint: 'Доля рекламных расходов вашей карточки в процентах от выручки.',
    factor2Legend: 'Ставка Топ-1',
    factor2Hint: 'Рекламная активность лидера ниши (снизил бюджет после распродажи).',
    summary:
      'После 60 дней стабильного выкупа без возвратов карточка набрала поведенческий вес и попала в авто-подборки, снизив ваш ДРР с 34% до 6%.',
    points: [
      { date: '01.10', sales: 10, factorValue: 85, factor2Value: 90, rawLabel: 'ДРР 34%', rawLabel2: 'CPM 420₽' },
      { date: '15.10', sales: 14, factorValue: 82, factor2Value: 88, rawLabel: 'ДРР 32%', rawLabel2: 'CPM 410₽' },
      { date: '01.11', sales: 19, factorValue: 75, factor2Value: 85, rawLabel: 'ДРР 29%', rawLabel2: 'CPM 395₽' },
      { date: '15.11', sales: 28, factorValue: 64, factor2Value: 70, rawLabel: 'ДРР 24%', rawLabel2: 'CPM 330₽' },
      { date: '01.12', sales: 52, factorValue: 45, factor2Value: 45, rawLabel: 'ДРР 17%', rawLabel2: 'CPM 210₽' },
      { date: '15.12', sales: 95, factorValue: 25, factor2Value: 30, rawLabel: 'ДРР 9%', rawLabel2: 'CPM 150₽' },
      { date: '01.01', sales: 132, factorValue: 18, factor2Value: 25, rawLabel: 'ДРР 7%', rawLabel2: 'CPM 130₽' },
      { date: '15.01', sales: 160, factorValue: 15, factor2Value: 20, rawLabel: 'ДРР 6%', rawLabel2: 'CPM 110₽' },
    ],
    table: [
      { name: 'Рекомендательные полки', hint: 'Доля показов из блоков «С этим покупают» от общего трафика.', prev: '4%', now: '49%', delta: '+45%' },
      { name: 'Рейтинг / отзывы', hint: 'Средняя оценка карточки и количество подтверждённых выкупов.', prev: '4.6 ★ (12 шт)', now: '4.9 ★ (84 шт)', delta: '+0.3 ★' },
      { name: 'Доля рекламы (ДРР)', hint: 'Формула: Рекламный бюджет / Общая выручка за период.', prev: '34%', now: '6%', delta: '-28%' },
    ],
  },
  {
    id: 'reviews',
    label: '4. Расклейка вариаций у конкурента',
    factorLegend: 'Отзывы Топ-1',
    factorHint: 'Количество отзывов на карточке Конкурента №1.',
    factor2Legend: 'Отзывы Топ-2',
    factor2Hint: 'Количество отзывов на карточке Конкурента №2 (попал под санкции за самовыкупы).',
    summary:
      'Оба лидера попали под чистку отзывов и расклейку вариаций. Покупатели массово перетекли в вашу карточку с честным рейтингом 4.9★.',
    points: [
      { date: '01.10', sales: 13, factorValue: 92, factor2Value: 76, rawLabel: '3400 шт', rawLabel2: '2600 шт' },
      { date: '15.10', sales: 13, factorValue: 94, factor2Value: 78, rawLabel: '3480 шт', rawLabel2: '2690 шт' },
      { date: '01.11', sales: 15, factorValue: 96, factor2Value: 80, rawLabel: '3550 шт', rawLabel2: '2750 шт' },
      { date: '15.11', sales: 14, factorValue: 98, factor2Value: 82, rawLabel: '3610 шт', rawLabel2: '2810 шт' },
      { date: '01.12', sales: 78, factorValue: 8, factor2Value: 40, rawLabel: '120 шт', rawLabel2: '1300 шт' },
      { date: '15.12', sales: 118, factorValue: 10, factor2Value: 12, rawLabel: '145 шт', rawLabel2: '310 шт' },
      { date: '01.01', sales: 140, factorValue: 12, factor2Value: 14, rawLabel: '180 шт', rawLabel2: '340 шт' },
      { date: '15.01', sales: 162, factorValue: 14, factor2Value: 15, rawLabel: '210 шт', rawLabel2: '360 шт' },
    ],
    table: [
      { name: 'Конверсия в заказ (CR2)', hint: 'Формула: Заказы / Корзины × 100%.', prev: '3.1%', now: '9.4%', delta: '+6.3%' },
      { name: 'Отзывы Топ-1 / Топ-2', hint: 'Суммарная база отзывов двух главных конкурентов.', prev: '3400 / 2600 шт', now: '120 / 310 шт', delta: '-93%' },
      { name: 'Позиция в выдаче', hint: 'Среднее место вашей карточки по высокочастотному запросу.', prev: '24 место', now: '2 место', delta: '+22 поз.' },
    ],
  },
  {
    id: 'spp',
    label: '5. Перекос СПП и ценового коридора',
    factorLegend: 'Цена Топ-1',
    factorHint: 'Розничная цена витрины у Конкурента №1.',
    factor2Legend: 'Ваша витрина',
    factor2Hint: 'Ваша розничная цена после включения повышенного СПП 24%.',
    summary:
      'Маркетплейс включил повышенный соинвест (СПП 24%) на сегмент 300–350 ₽. Ваша цена 335 ₽ на витрине стала дешевле конкурентов.',
    points: [
      { date: '01.10', sales: 14, factorValue: 68, factor2Value: 85, rawLabel: '275 ₽', rawLabel2: '295 ₽' },
      { date: '15.10', sales: 15, factorValue: 68, factor2Value: 82, rawLabel: '275 ₽', rawLabel2: '290 ₽' },
      { date: '01.11', sales: 16, factorValue: 70, factor2Value: 80, rawLabel: '279 ₽', rawLabel2: '285 ₽' },
      { date: '15.11', sales: 21, factorValue: 72, factor2Value: 74, rawLabel: '282 ₽', rawLabel2: '278 ₽' },
      { date: '01.12', sales: 72, factorValue: 75, factor2Value: 42, rawLabel: '289 ₽', rawLabel2: '254 ₽' },
      { date: '15.12', sales: 108, factorValue: 76, factor2Value: 40, rawLabel: '292 ₽', rawLabel2: '251 ₽' },
      { date: '01.01', sales: 139, factorValue: 78, factor2Value: 40, rawLabel: '295 ₽', rawLabel2: '251 ₽' },
      { date: '15.01', sales: 165, factorValue: 78, factor2Value: 38, rawLabel: '295 ₽', rawLabel2: '249 ₽' },
    ],
    table: [
      { name: 'Ваша цена витрины', hint: 'Цена для покупателя с учётом повышенного СПП.', prev: '285 ₽ (СПП 10%)', now: '254 ₽ (СПП 24%)', delta: '-31 ₽' },
      { name: 'Цена Конкурента №1', hint: 'Цена на витрине главного конкурента (не попал в сетку СПП).', prev: '275 ₽', now: '289 ₽', delta: '+14 ₽' },
      { name: 'Доля выкупов в сегменте', hint: 'Ваша доля от всех продаж категории в диапазоне 250–350 ₽.', prev: '5.2%', now: '27.8%', delta: '+22.6%' },
    ],
  },
];
