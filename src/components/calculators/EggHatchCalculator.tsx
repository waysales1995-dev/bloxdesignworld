'use client';

import { useState } from 'react';

export function EggHatchCalculator() {
  const [dropChance, setDropChance] = useState(1);
  const [hatches, setHatches] = useState(100);
  const [eggCost, setEggCost] = useState(250);

  const p = Math.min(1, Math.max(0.00001, dropChance / 100));
  const n = Math.max(1, Math.floor(hatches));
  const cost = Math.max(0, eggCost);

  const atLeastOne = (1 - Math.pow(1 - p, n)) * 100;
  const expectedHatches = Math.round(1 / p);
  const totalSpend = n * cost;
  const hatchesFor90 = Math.ceil(Math.log(0.1) / Math.log(1 - p));

  const verdict =
    atLeastOne >= 80
      ? 'Strong odds. You are well inside the expected range to pull at least one.'
      : atLeastOne >= 50
      ? 'Coin-flip territory. You could get lucky, or miss completely—budget extra.'
      : 'Long shot. Treat this as a bonus drop rather than a guaranteed target.';

  return (
    <div className="tool-panel">
      <div className="tool-panel-head">
        <div>
          <span className="eyebrow">RNG &amp; DROP CHANCES</span>
          <h2>Egg hatch odds calculator</h2>
        </div>
        <span className="tag tag-acid">Free tool</span>
      </div>

      <div className="input-grid">
        <div className="field">
          <label htmlFor="eg-chance">Drop chance (%)</label>
          <input
            id="eg-chance"
            type="number"
            min="0.001"
            max="100"
            step="any"
            value={dropChance}
            onChange={(e) => setDropChance(Number(e.target.value))}
          />
          <small>Example: 1 for a 1% pet, 0.1 for 1-in-1,000</small>
        </div>
        <div className="field">
          <label htmlFor="eg-hatches">Number of eggs you will hatch</label>
          <input
            id="eg-hatches"
            type="number"
            min="1"
            step="1"
            value={hatches}
            onChange={(e) => setHatches(Number(e.target.value))}
          />
          <small>How many rolls you plan to open</small>
        </div>
        <div className="field">
          <label htmlFor="eg-cost">Cost per egg (coins or gems)</label>
          <input
            id="eg-cost"
            type="number"
            min="0"
            step="any"
            value={eggCost}
            onChange={(e) => setEggCost(Number(e.target.value))}
          />
          <small>Optional—calculates total spend</small>
        </div>
        <div className="field">
          <label>Total spend for {n.toLocaleString()} eggs</label>
          <div
            style={{
              minHeight: 46,
              padding: '10px 12px',
              border: '1px solid #a5afa5',
              background: '#e5e0ce',
              fontFamily: 'var(--mono)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {totalSpend.toLocaleString()}
          </div>
          <small>Coins or gems needed for this batch</small>
        </div>
      </div>

      <div className="result-panel">
        <div>
          <span>Chance of at least one drop</span>
          <p>{verdict}</p>
        </div>
        <strong>{atLeastOne.toFixed(1)}%</strong>
        <p className="result-small">
          Average hatches needed: {expectedHatches.toLocaleString()} · For 90% confidence:{' '}
          {hatchesFor90.toLocaleString()} eggs
        </p>
      </div>
    </div>
  );
}
