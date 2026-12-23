import React from 'react';
import { AlgoType } from './searchEngine';
import { ALGO_GUIDES } from './data';

interface Props {
  selectedAlgo: AlgoType;
  onSelect: (algo: AlgoType) => void;
}

export const ConceptCardsWidget: React.FC<Props> = ({ selectedAlgo, onSelect }) => (
  <section style={{ marginBottom: 24 }}>
    <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>
      1. How Each Algorithm Thinks (Click a Card to Activate)
    </h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: 12 }}>
      {ALGO_GUIDES.map((item) => {
        const active = item.id === selectedAlgo;
        return (
          <div
            key={item.id}
            onClick={() => onSelect(item.id)}
            style={{
              background: active ? '#172554' : '#1e293b',
              border: `1px solid ${active ? '#38bdf8' : '#334155'}`,
              borderRadius: 10,
              padding: 14,
              cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: 11, color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase' }}>
              {item.nickname}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, margin: '4px 0 8px' }}>{item.name}</div>
            <div style={{ fontSize: 12, background: '#0f172a', padding: '6px 8px', borderRadius: 6, color: '#e2e8f0', marginBottom: 8 }}>
              <strong>Rule:</strong> {item.rule}
            </div>
            <p style={{ fontSize: 13, color: '#cbd5e1', margin: '0 0 8px' }}>{item.analogy}</p>
            <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>
              <strong>Trade-off:</strong> {item.tradeoff}
            </p>
          </div>
        );
      })}
    </div>
  </section>
);
