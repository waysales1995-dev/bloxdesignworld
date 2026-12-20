'use client';

import { useState } from 'react';

export function GamepassCalculator() {
  const [robuxCost, setRobuxCost] = useState(299);
  const [boostMult, setBoostMult] = useState(2);
  const [hoursPlayed, setHoursPlayed] = useState(10);

  const safeRobux = Math.max(0, robuxCost);
  const safeMult = Math.max(1.01, boostMult);
  const safeHours = Math.max(0.5, hoursPlayed);

  // At 2x speed, 10 hours of progress is done in 5 hours -> 5 hours saved.
  const hoursSaved = safeHours - safeHours / safeMult;
  const robuxPerHourSaved = hoursSaved > 0 ? safeRobux / hoursSaved : 0;

  const verdict =
    robuxPerHourSaved <= 40
      ? 'Great value if you genuinely plan to play this game for the hours you entered.'
      : robuxPerHourSaved <= 120
      ? 'Decent convenience buy, but check if free rebirths get you close enough first.'
      : 'Skip it for now. Play longer first so you know you actually want the grind speedup.';

  return (
    <div className="tool-panel">
      <div className="tool-panel-head">
        <div>
          <span className="eyebrow">ROBUX VALUE CHECK</span>
          <h2>Gamepass value calculator</h2>
        </div>
        <span className="tag tag-acid">Free tool</span>
      </div>

      <div className="input-grid">
        <div className="field">
          <label htmlFor="gp-robux">Gamepass cost (Robux)</label>
          <input
            id="gp-robux"
            type="number"
            min="0"
            step="1"
            value={robuxCost}
            onChange={(e) => setRobuxCost(Number(e.target.value))}
          />
          <small>Price shown in the game store</small>
        </div>
        <div className="field">
          <label htmlFor="gp-mult">Progress speed multiplier</label>
          <input
            id="gp-mult"
            type="number"
            min="1.05"
            step="0.1"
            value={boostMult}
            onChange={(e) => setBoostMult(Number(e.target.value))}
          />
          <small>Example: 2 for 2× Cash, 1.5 for 50% faster</small>
        </div>
        <div className="field">
          <label htmlFor="gp-hours">Hours you plan to play</label>
          <input
            id="gp-hours"
            type="number"
            min="0.5"
            step="0.5"
            value={hoursPlayed}
            onChange={(e) => setHoursPlayed(Number(e.target.value))}
          />
          <small>Be honest—most players drop a game after 3–10 hrs</small>
        </div>
        <div className="field">
          <label>Time saved</label>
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
            {hoursSaved.toFixed(1)} hours
          </div>
          <small>Grind time skipped over {safeHours} hours</small>
        </div>
      </div>

      <div className="result-panel">
        <div>
          <span>Cost per hour saved</span>
          <p>{verdict}</p>
        </div>
        <strong>{Math.round(robuxPerHourSaved).toLocaleString()} R$</strong>
        <p className="result-small">
          Lower is better · Compare against other passes before spending Robux
        </p>
      </div>
    </div>
  );
}
