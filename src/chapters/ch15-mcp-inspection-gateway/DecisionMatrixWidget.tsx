import React from 'react';
import { MCP_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. MCP Deployment Architecture Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>MCP Topology</th><th style={{ padding: 8 }}>Isolation Boundary</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {MCP_DECISION_ROWS.map((r) => (
              <tr key={r.architecture} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.architecture}</td>
                <td style={{ padding: 8 }}>{r.isolation}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production MCP Security Lessons and Bridge to Chapter 16</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Treat Tool Descriptions as Executable Code:</strong> Because an MCP server's tool description is injected straight into the LLM's system/tool prompt, any unpinned change to a tool description is equivalent to remote code injection into your agent's brain.</li>
          <li><strong>Architectural Privilege Separation (Ch 16 Preview):</strong> Even with an MCP Gateway, letting one agent both browse untrusted websites and call privileged write tools creates high risk—Chapter 16 solves this by splitting agents into an isolated <strong>Researcher</strong> and a restricted <strong>Executor</strong>.</li>
        </ul>
      </div>
    </section>
  </>
);
