import React from 'react';
import { HARNESS_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Agent Architecture Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Pattern</th><th style={{ padding: 8 }}>Latency</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {HARNESS_DECISION_ROWS.map((r) => (
              <tr key={r.pattern} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.pattern}</td>
                <td style={{ padding: 8 }}>{r.latency}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Real-World Engineering and Security Bridge</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Minimal Coding Agents (SWE-agent, Claude Code, Pi):</strong> Production coding harnesses strip away heavy frameworks in favor of a tight ~100-line loop with clean file and bash tools, letting the model iterate until tests pass.</li>
          <li><strong>Why Tool Execution Is Security Ground Zero (Part IV-V Preview):</strong> Because the harness executes whatever tool arguments the model emits, an indirect prompt injection inside a file or webpage can hijack the loop—which is why Chapters 12 and 15 add short-lived JWTs and MCP inspection proxies around this loop.</li>
        </ul>
      </div>
    </section>
  </>
);
