import React from 'react';
import { GOVERNANCE_MATRIX_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. EU AI Act Risk Tier & Engineering Obligation Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Risk Tier</th><th style={{ padding: 8 }}>Statutory Duty</th>
              <th style={{ padding: 8 }}>Required Engineering Controls</th><th style={{ padding: 8 }}>Audit Evidence</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {GOVERNANCE_MATRIX_ROWS.map((r) => (
              <tr key={r.tier} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.tier}</td>
                <td style={{ padding: 8 }}>{r.obligation}</td><td style={{ padding: 8 }}>{r.engineering}</td><td style={{ padding: 8 }}>{r.audit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Curriculum Capstone: From First Principles to Trustworthy Production AI</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Parts I–III (Foundations, Robotics & Agent Harnesses, Ch 01–09):</strong> You built intuition from A* search, neural gradients, attention, and KV caches up to sim-to-real robotics safety shields, deterministic agent loops, context compaction, and forward-deployed enterprise adapters.</li>
          <li style={{ marginBottom: 8 }}><strong>Parts IV–V (Security Perimeter & Agentic Guardrails, Ch 10–16):</strong> You hardened every trust boundary using PII tokenization proxies, row-level secure RAG, 5-minute scoped JWTs, safetensors weight scanners, trajectory drift monitors, MCP inspection gateways, and schema-isolated multi-agent pipelines.</li>
          <li><strong>Part VI (Continuous Eval, Red-Teaming & Governance, Ch 17–20):</strong> You closed the engineering loop with calibrated CI/CD judges, evolutionary PAIR red-teaming, OpenTelemetry kill-switches, and machine-readable EU AI Act conformity—proving that trustworthy AI is engineered, verified, and governed end-to-end.</li>
        </ul>
      </div>
    </section>
  </>
);
