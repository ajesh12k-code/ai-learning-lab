import React from 'react';
import { RL_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Robotics Learning Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Approach</th><th style={{ padding: 8 }}>Training Cost</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {RL_DECISION_ROWS.map((r) => (
              <tr key={r.approach} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.approach}</td>
                <td style={{ padding: 8 }}>{r.training}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Real-World Problem Solving and Bridge to AI Agents</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>MuJoCo and ONNX Edge Deployment:</strong> Robotics teams train PPO policies across thousands of randomized MuJoCo environments, export lightweight ONNX weights, and wrap them in deterministic safety nodes before running on real arms.</li>
          <li><strong>RLHF and Reasoning LLMs (Part III-VI Bridge):</strong> The exact same Reinforcement Learning loop trains modern LLMs—using human preferences or code verifiers as the reward signal, where reward hacking causes sycophancy or fabricated answers.</li>
        </ul>
      </div>
    </section>
  </>
);
