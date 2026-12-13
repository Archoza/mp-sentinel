export type Marketplace = 'WB' | 'OZON';

export interface RepricerSku {
  id: string;
  mp: Marketplace;
  nmId: string;
  name: string;
  costPrice: number;       // Себестоимость
  logistics: number;       // Логистика + комиссия
  basePrice: number;       // Базовая цена до акций (200 ₽)
  targetPrice: number;     // Целевая цена селлера (335 ₽)
  minMarginPct: number;    // Мин. порог маржи %
  sppPct: number;          // СПП / Соинвест маркетплейса %
  promoSpikePrice: number; // Цена при баге авто-акции (400 ₽)
  currentPrice: number;
  inAutoPromo: boolean;
  protected: boolean;
}

export interface RnpRow {
  id: string;
  mp: Marketplace;
  sku: string;
  title: string;
  impressions: number;
  ctr: number;
  ctrDelta: number;      // Динамика % к прошлой неделе
  cartConv: number;      // Конверсия в корзину %
  cartConvDelta: number;
  orders: number;
  buyoutPct: number;
  profitRub: number;
  aiAlert?: {
    severity: 'critical' | 'warning' | 'growth';
    metric: string;
    diagnosis: string;
    action: string;
  };
}

export interface AnomalyPoint {
  date: string;
  sales: number;
  competitor1Stock: number;
  competitor2Stock: number;
  event?: string;
}
