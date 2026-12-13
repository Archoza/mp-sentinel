'use client';

import { useState } from 'react';
import { INITIAL_REPRICER_SKUS } from '@/lib/mock-data';
import { RepricerSku } from '@/lib/types';
import { RepricerCard, SpikeMode } from './repricer-card';
import { RepricerLogs, LogEntry } from './repricer-logs';
import { TgToast, TgToastData } from './tg-toast';

export function RepricerModule() {
  const [skus, setSkus] = useState<RepricerSku[]>(INITIAL_REPRICER_SKUS);
  const [savedTotal, setSavedTotal] = useState(46100);
  const [spikeModes, setSpikeModes] = useState<Record<string, SpikeMode>>({});
  const [removedMap, setRemovedMap] = useState<Record<string, boolean>>({});
  const [tgToast, setTgToast] = useState<TgToastData | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init-1',
      time: '12:00:04',
      type: 'action',
      text: '[WORKER] Синхронизация WB/Ozon Open API завершена. Активен контроль 3 SKU.',
    },
  ]);

  const nowTime = () => new Date().toTimeString().slice(0, 8);

  const toggleProtection = (id: string) => {
    setSkus((prev) =>
      prev.map((s) => (s.id === id ? { ...s, protected: !s.protected } : s))
    );
  };

  const simulatePromoSpike = async (sku: RepricerSku) => {
    const mode = spikeModes[sku.id] || 'overprice';
    const spikePrice = mode === 'overprice' ? sku.promoSpikePrice : sku.basePrice;
    const targetProfit = sku.targetPrice - sku.costPrice - sku.logistics;
    const unitDelta = spikePrice - sku.costPrice - sku.logistics;
    const dailyLoss = mode === 'dumping' ? Math.abs(unitDelta) * 35 : targetProfit * 35;

    setRemovedMap((prev) => ({ ...prev, [sku.id]: false }));
    setSkus((prev) =>
      prev.map((s) =>
        s.id === sku.id ? { ...s, currentPrice: spikePrice, inAutoPromo: true } : s
      )
    );

    const alertMsg =
      mode === 'dumping'
        ? `[${sku.mp} ГОРИТ!] Авто-акция уронила цену #${sku.nmId} до ${spikePrice} ₽! Убыток ${unitDelta} ₽/шт (−${dailyLoss} ₽/д).`
        : `[${sku.mp} СБОЙ!] Авто-акция выкинула цену #${sku.nmId} на ${spikePrice} ₽! Потери −${dailyLoss} ₽/д.`;

    setLogs((prev) => [
      { id: `${Date.now()}-1`, time: nowTime(), type: 'alert', text: alertMsg },
      ...prev,
    ]);

    const tgText =
      `🔥 <b>MP SENTINEL: Сбой в акции ${sku.mp}</b>\n` +
      `📦 <b>${sku.name}</b> (<code>#${sku.nmId}</code>)\n` +
      `⚠️ Текущая цена: <b>${spikePrice} ₽</b> (цель ${sku.targetPrice} ₽)`;

    try {
      await fetch('/api/tg-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: tgText, skuId: sku.nmId }),
      });
    } catch {}

    setTgToast({
      skuId: sku.id,
      skuName: sku.name,
      nmId: sku.nmId,
      mp: sku.mp,
      basePrice: sku.basePrice,
      spikePrice,
      targetPrice: sku.targetPrice,
      profit: targetProfit,
    });
  };

  const handleTgDecision = (skuId: string, action: 'lock' | 'exit') => {
    const sku = skus.find((s) => s.id === skuId);
    if (!sku) return;

    const targetProfit = sku.targetPrice - sku.costPrice - sku.logistics;
    const dailySaved = targetProfit * 35;

    setSkus((prev) =>
      prev.map((s) =>
        s.id === skuId ? { ...s, currentPrice: s.targetPrice, inAutoPromo: false } : s
      )
    );
    setRemovedMap((prev) => ({ ...prev, [skuId]: action === 'exit' }));
    setSavedTotal((prev) => prev + dailySaved);

    const logText =
      action === 'lock'
        ? `[TG ACTION] Подтверждена цена ${sku.targetPrice} ₽ для #${sku.nmId}. Спасено +${dailySaved} ₽/д.`
        : `[TG ACTION] Товар #${sku.nmId} снят с акции ${sku.mp}. Возвращена цена ${sku.targetPrice} ₽.`;

    setLogs((prev) => [
      { id: `${Date.now()}-2`, time: nowTime(), type: 'tg', text: logText },
      ...prev,
    ]);
    setTgToast(null);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="flex flex-col gap-3 lg:col-span-2">
        {skus.map((sku) => (
          <RepricerCard
            key={sku.id}
            sku={sku}
            mode={spikeModes[sku.id] || 'overprice'}
            isRemoved={Boolean(removedMap[sku.id] && sku.currentPrice === sku.targetPrice)}
            onToggleProtection={toggleProtection}
            onChangeMode={(id, m) => setSpikeModes((p) => ({ ...p, [id]: m }))}
            onSimulate={simulatePromoSpike}
          />
        ))}
      </div>

      <RepricerLogs logs={logs} savedTotal={savedTotal} />
      <TgToast data={tgToast} onAction={handleTgDecision} onClose={() => setTgToast(null)} />
    </div>
  );
}
