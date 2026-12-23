import React from 'react';
import { DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Engineering Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Algorithm</th><th style={{ padding: 8 }}>Shortest?</th>
              <th style={{ padding: 8 }}>Compute</th><th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {DECISION_ROWS.map((r) => (
              <tr key={r.name} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.name}</td>
                <td style={{ padding: 8 }}>{r.shortest}</td><td style={{ padding: 8 }}>{r.cost}</td>
                <td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Real-World Problem Solving</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Mobile Robotics (ROS 2 Nav2):</strong> Warehouse AGVs run A* on occupancy grids to plan collision-free global paths before local wheel controllers execute.</li>
          <li><strong>LLM Reasoning (Tree-of-Thoughts):</strong> Reasoning models treat intermediate thoughts as graph nodes, using BFS or A* with a verifier score to escape dead-end hallucinations.</li>
        </ul>
      </div>
    </section>
  </>
);
