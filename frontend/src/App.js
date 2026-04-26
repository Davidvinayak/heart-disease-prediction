import { useState } from "react";

const fields = [
  {
    key: "male",
    label: "Sex",
    type: "select",
    options: [
      { value: "1", label: "Male" },
      { value: "0", label: "Female" },
    ],
  },
  { key: "age", label: "Age (years)", type: "number", placeholder: "e.g. 45", min: 1, max: 120 },
  {
    key: "education",
    label: "Education Level",
    type: "select",
    options: [
      { value: "1", label: "1 – Some High School" },
      { value: "2", label: "2 – High School / GED" },
      { value: "3", label: "3 – Some College" },
      { value: "4", label: "4 – College Degree" },
    ],
  },
  {
    key: "currentSmoker",
    label: "Current Smoker?",
    type: "select",
    options: [
      { value: "1", label: "Yes" },
      { value: "0", label: "No" },
    ],
  },
  { key: "cigsPerDay", label: "Cigarettes Per Day", type: "number", placeholder: "e.g. 10", min: 0 },
  {
    key: "BPMeds",
    label: "On Blood Pressure Medication?",
    type: "select",
    options: [
      { value: "1", label: "Yes" },
      { value: "0", label: "No" },
    ],
  },
  {
    key: "prevalentStroke",
    label: "Previous Stroke?",
    type: "select",
    options: [
      { value: "1", label: "Yes" },
      { value: "0", label: "No" },
    ],
  },
  {
    key: "prevalentHyp",
    label: "Prevalent Hypertension?",
    type: "select",
    options: [
      { value: "1", label: "Yes" },
      { value: "0", label: "No" },
    ],
  },
  {
    key: "diabetes",
    label: "Diabetes?",
    type: "select",
    options: [
      { value: "1", label: "Yes" },
      { value: "0", label: "No" },
    ],
  },
  { key: "totChol", label: "Total Cholesterol (mg/dL)", type: "number", placeholder: "e.g. 200", min: 0 },
  { key: "sysBP", label: "Systolic Blood Pressure (mmHg)", type: "number", placeholder: "e.g. 120", min: 0 },
  { key: "diaBP", label: "Diastolic Blood Pressure (mmHg)", type: "number", placeholder: "e.g. 80", min: 0 },
  { key: "BMI", label: "BMI", type: "number", placeholder: "e.g. 24.5", min: 0, step: "0.1" },
  { key: "heartRate", label: "Heart Rate (bpm)", type: "number", placeholder: "e.g. 72", min: 0 },
  { key: "glucose", label: "Glucose Level (mg/dL)", type: "number", placeholder: "e.g. 90", min: 0 },
];

const initialForm = Object.fromEntries(fields.map((f) => [f.key, ""]));

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0d0f14;
    --surface: #13161e;
    --card: #1a1e2a;
    --border: #252a38;
    --accent: #e05252;
    --accent-glow: rgba(224,82,82,0.18);
    --accent2: #52a8e0;
    --text: #eaedf5;
    --muted: #8891aa;
    --success: #3ecf8e;
    --success-glow: rgba(62,207,142,0.15);
    --danger: #e05252;
    --danger-glow: rgba(224,82,82,0.15);
    --input-bg: #0f1118;
    --radius: 12px;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 48px 16px 80px;
    position: relative;
    overflow: hidden;
  }

  .bg-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.12;
    pointer-events: none;
    z-index: 0;
  }
  .orb1 { width: 500px; height: 500px; background: var(--accent); top: -100px; right: -100px; }
  .orb2 { width: 400px; height: 400px; background: var(--accent2); bottom: -80px; left: -80px; }

  .header {
    text-align: center;
    margin-bottom: 40px;
    position: relative;
    z-index: 1;
  }

  .header-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--accent-glow);
    border: 1px solid rgba(224,82,82,0.3);
    border-radius: 100px;
    padding: 6px 16px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 20px;
  }

  .header h1 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2rem, 5vw, 3.2rem);
    line-height: 1.1;
    color: var(--text);
    margin-bottom: 12px;
  }

  .header h1 span { color: var(--accent); font-style: italic; }

  .header p {
    color: var(--muted);
    font-size: 15px;
    font-weight: 300;
    max-width: 480px;
    line-height: 1.7;
  }

  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 36px;
    width: 100%;
    max-width: 780px;
    position: relative;
    z-index: 1;
    box-shadow: 0 24px 80px rgba(0,0,0,0.4);
  }

  .section-title {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .section-title::before {
    content: '';
    display: inline-block;
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
    margin-bottom: 28px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  label {
    font-size: 12px;
    font-weight: 500;
    color: var(--muted);
    letter-spacing: 0.02em;
  }

  input, select {
    background: var(--input-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 400;
    padding: 10px 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    width: 100%;
    appearance: none;
    -webkit-appearance: none;
  }

  input::placeholder { color: #3d4460; }

  input:focus, select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
  }

  select {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238891aa' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    padding-right: 36px;
    cursor: pointer;
  }

  select option { background: #1a1e2a; }

  .divider {
    height: 1px;
    background: var(--border);
    margin: 28px 0;
  }

  .submit-btn {
    width: 100%;
    padding: 14px;
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: var(--radius);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    letter-spacing: 0.02em;
    transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    position: relative;
    overflow: hidden;
  }

  .submit-btn:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px var(--accent-glow);
  }

  .submit-btn:active:not(:disabled) { transform: translateY(0); }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .spinner {
    width: 18px; height: 18px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .result {
    margin-top: 24px;
    border-radius: var(--radius);
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 16px;
    animation: fadeIn 0.4s ease;
    border: 1px solid;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .result.high {
    background: var(--danger-glow);
    border-color: rgba(224,82,82,0.35);
  }

  .result.low {
    background: var(--success-glow);
    border-color: rgba(62,207,142,0.35);
  }

  .result-icon { font-size: 28px; flex-shrink: 0; }

  .result-text h3 {
    font-family: 'DM Serif Display', serif;
    font-size: 1.2rem;
    margin-bottom: 4px;
  }

  .result.high .result-text h3 { color: var(--danger); }
  .result.low  .result-text h3 { color: var(--success); }

  .result-text p {
    font-size: 13px;
    color: var(--muted);
    line-height: 1.5;
  }

  .error-box {
    margin-top: 20px;
    background: rgba(224,82,82,0.08);
    border: 1px solid rgba(224,82,82,0.25);
    border-radius: var(--radius);
    padding: 14px 18px;
    color: #f08080;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: fadeIn 0.3s ease;
  }

  .footer {
    margin-top: 32px;
    color: var(--muted);
    font-size: 12px;
    text-align: center;
    z-index: 1;
    position: relative;
  }
`;

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setResult(null);
    setError("");
  };

  const handleSubmit = async () => {
    // Validate all fields filled
    const missing = fields.filter((f) => form[f.key] === "");
    if (missing.length > 0) {
      setError(`Please fill in: ${missing.map((f) => f.label).join(", ")}`);
      return;
    }

    // Convert all values to numbers
    const payload = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, parseFloat(v)])
    );

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/predict/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status} – ${res.statusText}`);
      }

      const data = await res.json();
      setResult(data.prediction);
    } catch (err) {
      setError(err.message || "Failed to connect to the prediction server.");
    } finally {
      setLoading(false);
    }
  };

  // Group fields into sections
  const personalFields = fields.slice(0, 3);       // male, age, education
  const smokingFields  = fields.slice(3, 5);       // currentSmoker, cigsPerDay
  const medicalFields  = fields.slice(5, 9);       // BPMeds, prevalentStroke, prevalentHyp, diabetes
  const vitalFields    = fields.slice(9);           // totChol, sysBP, diaBP, BMI, heartRate, glucose

  const renderField = (f) => (
    <div className="field" key={f.key}>
      <label htmlFor={f.key}>{f.label}</label>
      {f.type === "select" ? (
        <select
          id={f.key}
          value={form[f.key]}
          onChange={(e) => handleChange(f.key, e.target.value)}
        >
          <option value="">Select…</option>
          {f.options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : (
        <input
          id={f.key}
          type="number"
          placeholder={f.placeholder}
          min={f.min}
          max={f.max}
          step={f.step || "1"}
          value={form[f.key]}
          onChange={(e) => handleChange(f.key, e.target.value)}
        />
      )}
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="bg-orb orb1" />
        <div className="bg-orb orb2" />

        <header className="header">
          <div className="header-badge">❤️ Cardiovascular Risk</div>
          <h1>Heart Disease<br /><span>Prediction System</span></h1>
          <p>
            Fill in the patient's clinical and lifestyle data below.
            Our model will assess the 10-year coronary heart disease risk.
          </p>
        </header>

        <div className="card">

          <div className="section-title">Personal Information</div>
          <div className="grid">{personalFields.map(renderField)}</div>

          <div className="section-title">Smoking History</div>
          <div className="grid">{smokingFields.map(renderField)}</div>

          <div className="section-title">Medical History</div>
          <div className="grid">{medicalFields.map(renderField)}</div>

          <div className="section-title">Vital & Lab Measurements</div>
          <div className="grid">{vitalFields.map(renderField)}</div>

          <div className="divider" />

          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Analyzing…
              </>
            ) : (
              <>🔍 Predict Heart Disease Risk</>
            )}
          </button>

          {error && (
            <div className="error-box">
              ⚠️ {error}
            </div>
          )}

          {result !== null && (
            <div className={`result ${result === 1 ? "high" : "low"}`}>
              <div className="result-icon">{result === 1 ? "⚠️" : "✅"}</div>
              <div className="result-text">
                <h3>{result === 1 ? "High Risk" : "Low Risk"}</h3>
                <p>
                  {result === 1
                    ? "The model predicts elevated 10-year coronary heart disease risk. Please consult a healthcare professional."
                    : "The model predicts a low 10-year coronary heart disease risk. Maintain a healthy lifestyle."}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="footer">
          Powered by Framingham Heart Study features · For research purposes only
        </div>
      </div>
    </>
  );
}