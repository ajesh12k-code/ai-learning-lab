import React from 'react';
import { EVAL_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. AI Evaluation Strategy Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Evaluator Type</th><th style={{ padding: 8 }}>Speed / Cost</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {EVAL_DECISION_ROWS.map((r) => (
              <tr key={r.evaluator} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.evaluator}</td>
                <td style={{ padding: 8 }}>{r.speed}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production Eval Engineering and Bridge to Chapter 18</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Track Cohen's Kappa Against Human Labels:</strong> Treat your LLM-as-a-Judge like any ML model—measure its agreement with human domain experts on a 50-item calibration set whenever you update the grading rubric.</li>
          <li><strong>Static Golden Sets Are Not Enough (Ch 18 Preview):</strong> Attackers do not replay yesterday's fixed prompt strings—in Chapter 18, we pair static CI/CD regression suites with <strong>Automated Adversarial Red-Teaming</strong> that mutates attacks dynamically before every major release.</li>
        </ul>
      </div>
    </section>
  </>
);
