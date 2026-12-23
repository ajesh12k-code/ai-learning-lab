import React from 'react';

export const OverviewChapter: React.FC = () => (
  <div style={{ maxWidth: 860, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Interactive Learning Portfolio
    </span>
    <h1 style={{ fontSize: 32, marginTop: 12 }}>AI, Robotics & Security Engineering Lab</h1>
    <p style={{ color: '#cbd5e1', fontSize: 16 }}>
      A modular, hands-on visual guide progressing from foundational search algorithms and neural networks
      to robotics learning, autonomous agent harnesses, enterprise AI security, and EU AI Act governance.
    </p>
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 20, marginTop: 24 }}>
      <h3 style={{ marginTop: 0, color: '#38bdf8' }}>How Each Chapter Works</h3>
      <ul style={{ color: '#cbd5e1', paddingLeft: 20 }}>
        <li><strong>Plain-English Intuition:</strong> Real-world analogies before equations or jargon.</li>
        <li><strong>Interactive Parameter Lab:</strong> Live visualizers where tweaking sliders reveals system behavior.</li>
        <li><strong>Engineering Decision Matrix:</strong> When to use each technique, when to avoid it, and production trade-offs.</li>
      </ul>
    </div>
  </div>
);
