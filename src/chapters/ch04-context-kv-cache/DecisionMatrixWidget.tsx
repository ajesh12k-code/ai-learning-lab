import React from 'react';
import { MEMORY_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Memory Strategy Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Strategy</th><th style={{ padding: 8 }}>GPU VRAM</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {MEMORY_DECISION_ROWS.map((r) => (
              <tr key={r.strategy} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.strategy}</td>
                <td style={{ padding: 8 }}>{r.vram}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Real-World Engineering and Security Implications</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Preventing GPU Out-of-Memory (OOM) Crashes:</strong> In production inference servers (like vLLM), unbounded KV caches are the #1 cause of crashes—engineers enforce strict token budgets and paged attention.</li>
          <li><strong>Context Poisoning and Cross-Tenant Leaks (Part IV-V Preview):</strong> Never share a single KV cache prefix across different security clearance levels, and always sanitize untrusted web data before it enters an agent's persistent context window.</li>
        </ul>
      </div>
    </section>
  </>
);
