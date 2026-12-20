'use client';

import { useState } from 'react';

export function RebirthCalculator() {
  const [income, setIncome] = useState(12);
  const [cost, setCost] = useState(1800);
  const [multiplier, setMultiplier] = useState(1.5);
  const [copied, setCopied] = useState(false);

  const safeIncome = Math.max(0.01, income);
  const safeCost = Math.max(0, cost);
  const safeMult = Math.max(1.01, multiplier);

  const timeToSaveSec = safeCost / safeIncome;
  const newIncome = safeIncome * safeMult;
  const catchUpSec = safeCost / (newIncome - safeIncome);
  const totalPaybackSec = timeToSaveSec + catchUpSec;

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec)) return '—';
    if (sec < 60) return `${Math.round(sec)} sec`;
    if (sec < 3600) return `${(sec / 60).toFixed(1)} min`;
    return `${(sec / 3600).toFixed(2)} hr`;
  };

  const verdict =
    totalPaybackSec <= 600
      ? 'Instant press. You earn the rebirth back in under 10 minutes.'
      : totalPaybackSec <= 2400
      ? 'Good timing if you plan to keep playing for at least another 30–40 minutes.'
      : 'Hold off unless you are unlocking a new zone, pet slot, or permanent perk.';

  const shareUrl = () => {
    const url = `${window.location.origin}/tools/rebirth-payback-calculator?income=${safeIncome}&cost=${safeCost}&multiplier=${safeMult}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-panel">
      <div className="tool-panel-head">
        <div>
          <span className="eyebrow">REBIRTH TIMING</span>
          <h2>Rebirth payback calculator</h2>
        </div>
        <span className="tag tag-acid">Free tool</span>
      </div>

      <div className="input-grid">
        <div className="field">
          <label htmlFor="rb-income">Current income per second</label>
          <input
            id="rb-income"
            type="number"
            min="0.1"
            step="any"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
          />
          <small>Coins/sec before hitting rebirth</small>
        </div>
        <div className="field">
          <label htmlFor="rb-cost">Rebirth cost</label>
          <input
            id="rb-cost"
            type="number"
            min="0"
            step="any"
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
          />
          <small>Total coins required to reset</small>
        </div>
        <div className="field">
          <label htmlFor="rb-mult">New multiplier after rebirth</label>
          <input
            id="rb-mult"
            type="number"
            min="1.01"
            step="0.1"
            value={multiplier}
            onChange={(e) => setMultiplier(Number(e.target.value))}
          />
          <small>Example: 1.5 for a 50% boost, 2 for double</small>
        </div>
        <div className="field">
          <label>New income per second</label>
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
            {newIncome.toLocaleString(undefined, { maximumFractionDigits: 1 })} / sec
          </div>
          <small>Projected rate right after resetting</small>
        </div>
      </div>

      <div className="result-panel">
        <div>
          <span>Total break-even time</span>
          <p>{verdict}</p>
        </div>
        <strong>{formatTime(totalPaybackSec)}</strong>
        <p className="result-small">
          Time to save: {formatTime(timeToSaveSec)} · Catch-up after reset: {formatTime(catchUpSec)}
        </p>
      </div>

      <div className="share-row">
        <span>Want to send this exact setup to a friend?</span>
        <button type="button" className="share-button" onClick={shareUrl}>
          {copied ? 'Copied!' : 'Copy link'}
        </button>
      </div>
    </div>
  );
}
