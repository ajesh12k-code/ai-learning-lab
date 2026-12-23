import React from 'react';
import { MemoryMetrics } from './memoryEngine';

export const MemoryDeskVisual: React.FC<{ m: MemoryMetrics; windowLimit: number }> = ({ m, windowLimit }) => {
  const pct = (val: number) => `${Math.min(100, (val / windowLimit) * 100)}%`;

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
        <span><strong>Context Window Desk:</strong> {m.activeTokens.toLocaleString()} / {windowLimit.toLocaleString()} tokens ({m.utilizationPct}%)</span>
        {m.evictedTokens > 0 && <span style={{ color: '#f87171', fontWeight: 700 }}>Overflow: {m.evictedTokens.toLocaleString()} tokens forgotten!</span>}
      </div>

      <div style={{ display: 'flex', height: 26, background: '#0f172a', borderRadius: 8, overflow: 'hidden', border: '1px solid #334155' }}>
        <div style={{ width: pct(m.systemTokens), background: '#a855f7' }} title="System Prompt" />
        <div style={{ width: pct(m.memoryTokens), background: '#22c55e' }} title="Summary / RAG Memory" />
        <div style={{ width: pct(m.recentTokens), background: '#38bdf8' }} title="Recent Chat Turns" />
      </div>

      <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#cbd5e1', marginTop: 10, flexWrap: 'wrap' }}>
        <span><strong style={{ color: '#a855f7' }}>■</strong> System Prompt ({m.systemTokens})</span>
        <span><strong style={{ color: '#22c55e' }}>■</strong> Summary / RAG ({m.memoryTokens})</span>
        <span><strong style={{ color: '#38bdf8' }}>■</strong> Active Chat ({m.recentTokens})</span>
        <span><strong style={{ color: '#475569' }}>■</strong> Free Space ({Math.max(0, windowLimit - m.activeTokens)})</span>
      </div>
    </div>
  );
};
