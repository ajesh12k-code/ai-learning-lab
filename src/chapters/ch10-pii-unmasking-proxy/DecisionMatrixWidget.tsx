import React from 'react';
import { PII_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Enterprise Privacy Architecture Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Architecture</th><th style={{ padding: 8 }}>Privacy Posture</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {PII_DECISION_ROWS.map((r) => (
              <tr key={r.approach} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.approach}</td>
                <td style={{ padding: 8 }}>{r.privacy}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Real-World Security Engineering Takeaways</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Blast-Radius Containment Against Prompt Extraction:</strong> Even if an attacker successfully jailbreaks the cloud LLM or compromises third-party inference logs, they only ever capture temporary surrogate IDs (like <code>SSN_a91f02</code>) that are worthless outside your short-lived internal vault.</li>
          <li><strong>Defense-in-Depth (Regex + Local NER Model):</strong> Production proxies pair fast deterministic regexes (for SSNs, IBANs, credit cards) with a lightweight local Named Entity Recognition model to catch unstructured person names and street addresses before outbound dispatch.</li>
        </ul>
      </div>
    </section>
  </>
);
