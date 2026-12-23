import React from 'react';
import { SCALING_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Context Scaling Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Pattern</th><th style={{ padding: 8 }}>Token Cost</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {SCALING_DECISION_ROWS.map((r) => (
              <tr key={r.pattern} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.pattern}</td>
                <td style={{ padding: 8 }}>{r.cost}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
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
          <li style={{ marginBottom: 8 }}><strong>Claude Code and OpenCode Harnesses:</strong> Production coding agents combine automatic tool-output pruning, rolling compaction checkpoints around 75% capacity, and read-only exploration subagents so the main planner never loses track of user goals.</li>
          <li><strong>Least-Privilege Subagent Isolation (Part IV-V Preview):</strong> Subagents are also a security boundary—you can give a Web-Researcher subagent internet read access with zero write permissions, then sanitize its summary before passing it to a privileged Code-Writer agent (Chapter 16).</li>
        </ul>
      </div>
    </section>
  </>
);
