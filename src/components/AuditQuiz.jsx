import { useState } from "react";

const RECOMMENDATIONS = {
  leads: "Start here: every new lead gets an instant reply, is saved in one place, and someone on your team is reminded to follow up.",
  support: "Start here: an AI assistant answers your most common customer questions in seconds and passes harder ones to your team.",
  finance: "Start here: invoices and payment reminders go out on their own, and every payment is tracked, with a person checking the result.",
  reports: "Start here: your numbers are pulled from your apps into one report that lands in your inbox, without anyone typing it up.",
  other: "Start here: pick one job your team repeats every week. We’ll show you how it can run on its own.",
};

// Gives a quick suggestion in the page. Nothing is sent anywhere.
export default function AuditQuiz() {
  const [focus, setFocus] = useState("leads");
  const [time, setTime] = useState("1-3");
  const [result, setResult] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();
    const priority = time === "9+" ? " Since it takes 9 or more hours every week, this is a great place to start." : "";
    setResult(RECOMMENDATIONS[focus] + priority);
  };

  return (
    <form className="audit-form" id="audit-quiz" onSubmit={onSubmit}>
      <h3>Where should you start?</h3>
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
