'use client';

import { useState } from 'react';

type Mode = 'after' | 'before';
type SaleType = 'gamepass' | 'marketplace';

export function RobuxTaxCalculator() {
  const [mode, setMode] = useState<Mode>('after');
  const [saleType, setSaleType] = useState<SaleType>('gamepass');
  const [amount, setAmount] = useState(1000);

  const safeAmount = Math.max(0, Math.floor(amount || 0));
  // Gamepasses/dev products keep 70% (30% fee). Base Marketplace/avatar item commission is 30%.
  const keepRate = saleType === 'gamepass' ? 0.7 : 0.3;
  const feeRate = 1 - keepRate;

  const netReceived =
    mode === 'after' ? Math.floor(safeAmount * keepRate) : safeAmount;
  const listingPrice =
    mode === 'before' ? Math.ceil(safeAmount / keepRate) : safeAmount;
  const robloxFee = Math.max(0, listingPrice - netReceived);

  // Standard 2026 DevEx rate: $0.0038 per Earned Robux
  const devExUsd = netReceived * 0.0038;

  return (
    <div className="tool-panel">
      <div className="tool-panel-head">
        <div>
          <span className="eyebrow">ROBLOX FEE CALCULATOR</span>
          <h2>Robux tax calculator</h2>
        </div>
        <span className="tag tag-acid">2026 Rates</span>
      </div>

      <div className="filter-bar" style={{ marginBottom: 18 }} role="group" aria-label="Calculation mode">
        <button
          type="button"
          className="filter-chip"
          aria-pressed={mode === 'after'}
          onClick={() => setMode('after')}
        >
          What do I receive? (After tax)
        </button>
        <button
          type="button"
          className="filter-chip"
          aria-pressed={mode === 'before'}
          onClick={() => setMode('before')}
        >
          What should I charge? (Before tax)
        </button>
      </div>

      <div className="input-grid">
        <div className="field">
          <label htmlFor="rt-amount">
            {mode === 'after' ? 'Item or pass price (Robux)' : 'Desired Robux after tax'}
          </label>
          <input
            id="rt-amount"
            type="number"
            min="0"
            step="1"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
          <small>
            {mode === 'after'
              ? 'Total Robux the buyer pays'
              : 'Exact Robux you want to land in your balance'}
          </small>
        </div>

        <div className="field">
          <label htmlFor="rt-type">Sale type</label>
          <select
            id="rt-type"
            value={saleType}
            onChange={(e) => setSaleType(e.target.value as SaleType)}
          >
            <option value="gamepass">Gamepass / Dev Product (You keep 70%)</option>
            <option value="marketplace">Marketplace Avatar Item (Base 30% creator share)</option>
          </select>
          <small>
            {saleType === 'gamepass'
              ? '30% Roblox fee on passes, dev products & private servers'
              : 'Base 30% share for 2D/3D avatar items sold on Marketplace'}
          </small>
        </div>
      </div>

      <div className="result-panel">
        <div>
          <span>{mode === 'after' ? 'You receive after fee' : 'List the item for'}</span>
          <p>
            Roblox fee ({Math.round(feeRate * 100)}%): {robloxFee.toLocaleString()} R$ · Standard
            DevEx value: ${devExUsd.toFixed(2)} USD (at $0.0038/R$)
          </p>
        </div>
        <strong>
          {mode === 'after'
            ? `${netReceived.toLocaleString()} R$`
            : `${listingPrice.toLocaleString()} R$`}
        </strong>
        <p className="result-small">
          Pending sales typically clear in 3–7 days · Note: Marketplace items priced above the
          price floor can earn a higher progressive share
        </p>
      </div>
    </div>
  );
}
