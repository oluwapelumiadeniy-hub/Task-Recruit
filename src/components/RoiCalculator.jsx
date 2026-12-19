import { useState } from "react";

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

export default function RoiCalculator() {
  const [hours, setHours] = useState("");
  const [rate, setRate] = useState("");
  const weekly = Math.max(0, Number(hours) || 0) * Math.max(0, Number(rate) || 0);

  return (
    <div className="roi-panel">
      <div className="roi-copy">
        <h3>Estimated value of time saved</h3>
        <p>Hours saved per week × staff cost per hour.</p>
      </div>
      <div>
        <div className="roi-controls">
          <div className="field">
            <label htmlFor="hours-saved">Hours saved per week</label>
            <input id="hours-saved" type="number" min="0" step="0.5" placeholder="e.g. 5" value={hours} onChange={(e) => setHours(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="hourly-cost">Cost per hour (₦)</label>
            <input id="hourly-cost" type="number" min="0" step="100" placeholder="e.g. 5,000" value={rate} onChange={(e) => setRate(e.target.value)} />
          </div>
          <div className="roi-output">
            <small>Estimated value/week</small>
            <strong id="roi-weekly">{naira.format(weekly)}</strong>
          </div>
        </div>
        <p className="roi-disclaimer">Approx. <span id="roi-monthly">{naira.format(weekly * 4.33)}</span> per month, using 4.33 weeks. This is an estimate, not a guarantee.</p>
      </div>
    </div>
  );
}
