import React from 'react';
import { KINEMATICS_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Robotics Control Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Control Strategy</th><th style={{ padding: 8 }}>Latency</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {KINEMATICS_DECISION_ROWS.map((r) => (
              <tr key={r.method} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.method}</td>
                <td style={{ padding: 8 }}>{r.speed}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Real-World Problem Solving and Physical AI Safety</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Precision Agricultural Harvesting:</strong> Stereo cameras detect ripe fruit in 3D space while Inverse Kinematics guides a multi-joint manipulator around branches without bruising crops.</li>
          <li><strong>Hardware Rail Safety Interlocks:</strong> Just like software guardrails protect LLM tool calls, physical robots enforce deterministic workspace envelopes and joint velocity caps so an AI hallucination never slams a steel arm into a human or frame.</li>
        </ul>
      </div>
    </section>
  </>
);
