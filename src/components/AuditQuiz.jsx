import { useState } from "react";

const RECOMMENDATIONS = {
  leads: "A useful first step is to capture each new lead, send a quick reply, and remind someone to follow up.",
  support: "A useful first step is to answer common questions faster and pass harder questions to a person.",
  finance: "A useful first step is to move invoice or expense details into reports, with a person checking the result.",
  reports: "A useful first step is to collect updates from your tools into one regular report.",
  other: "A useful first step is to map one task your team repeats every week, then automate the repetitive steps.",
};

// Gives a quick suggestion in the page. Nothing is sent anywhere.
export default function AuditQuiz() {
  const [focus, setFocus] = useState("leads");
  const [time, setTime] = useState("1-3");
  const [result, setResult] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();
    const priority = time === "9+" ? " Since it takes 9 or more hours each week, it may be a good place to start." : "";
    setResult(RECOMMENDATIONS[focus] + priority);
  };

  return (
    <form className="audit-form" id="audit-quiz" onSubmit={onSubmit}>
      <h3>Get a quick automation suggestion</h3>
      <p>Your answers stay in this page and are not sent anywhere.</p>
      <div className="audit-controls">
        <div className="field">
          <label htmlFor="audit-focus">What takes the most time?</label>
          <select id="audit-focus" value={focus} onChange={(e) => setFocus(e.target.value)}>
            <option value="leads">Following up with leads</option>
            <option value="support">Replying to customer questions</option>
            <option value="finance">Invoices or finance tasks</option>
            <option value="reports">Reports and data entry</option>
            <option value="other">Something else</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="audit-time">Time spent each week</label>
          <select id="audit-time" value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="1-3">1–3 hours</option>
            <option value="4-8">4–8 hours</option>
            <option value="9+">9 or more hours</option>
          </select>
        </div>
        <button className="button button-coral" type="submit">Get a suggestion</button>
      </div>
      <div className={`audit-result${result ? " show" : ""}`} id="audit-result" aria-live="polite">{result}</div>
    </form>
  );
}
