import React from 'react';
import { OBSERVABILITY_CONCEPTS } from './data';

export const ConceptCardsWidget: React.FC = () => (
  <section style={{ marginBottom: 24 }}>
    <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>
      1. Runtime Observability & Kill-Switch Architecture (4 Core Pillars)
    </h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: 12 }}>
      {OBSERVABILITY_CONCEPTS.map((c) => (
        <div key={c.title} style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 }}>
          <div style={{ fontSize: 11, color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase' }}>{c.tag}</div>
          <div style={{ fontSize: 15, fontWeight: 700, margin: '4px 0 8px' }}>{c.title}</div>
          <div style={{ fontSize: 12, background: '#0f172a', padding: '6px 8px', borderRadius: 6, color: '#e2e8f0', marginBottom: 8 }}>
            <strong>Mechanism:</strong> {c.rule}
          </div>
          <p style={{ fontSize: 13, color: '#cbd5e1', margin: '0 0 8px' }}>{c.analogy}</p>
          <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}><strong>Trade-off:</strong> {c.tradeoff}</p>
        </div>
      ))}
    </div>
  </section>
);
