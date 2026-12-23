import React from 'react';
import { TokenItem } from './llmEngine';

export const TokenAttentionView: React.FC<{ tokens: TokenItem[] }> = ({ tokens }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
      <strong>Step A — Sub-word Tokens and Self-Attention Spotlight</strong> (brighter blue = higher attention weight):
    </div>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {tokens.map((t, idx) => {
        const high = t.attention > 0.5;
        return (
          <div
            key={idx}
            style={{
              background: high ? '#0369a1' : '#0f172a',
              border: `1px solid ${high ? '#38bdf8' : '#334155'}`,
              borderRadius: 8,
              padding: '6px 10px',
              minWidth: 72,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: '#f8fafc' }}>{t.text}</div>
            <div style={{ fontSize: 10, color: '#cbd5e1' }}>ID: {t.id}</div>
            <div style={{ fontSize: 10, color: high ? '#bae6fd' : '#64748b' }}>Attn: {Math.round(t.attention * 100)}%</div>
          </div>
        );
      })}
    </div>
  </div>
);
