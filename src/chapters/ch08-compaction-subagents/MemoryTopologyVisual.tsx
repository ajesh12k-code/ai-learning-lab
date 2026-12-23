import React from 'react';
import { CompactionMetrics, HarnessMode } from './compactionEngine';

export const MemoryTopologyVisual: React.FC<{ m: CompactionMetrics; budget: number; mode: HarnessMode }> = ({
  m, budget, mode,
}) => {
  const pct = (v: number) => `${Math.min(100, (v / budget) * 100)}%`;

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
        <span><strong>Lead Agent Context Window:</strong> {m.totalLeadTokens.toLocaleString()} / {budget.toLocaleString()} tokens (Peak {m.peakPct}%)</span>
        {m.overflowed && <span style={{ color: '#f87171', fontWeight: 700 }}>Context Overflowed! Early instructions lost</span>}
      </div>

      <div style={{ display: 'flex', height: 26, background: '#0f172a', borderRadius: 8, overflow: 'hidden', border: '1px solid #334155' }}>
        <div style={{ width: pct(m.systemTokens), background: '#a855f7' }} />
        <div style={{ width: pct(m.summaryTokens), background: '#22c55e' }} />
        <div style={{ width: pct(m.activeTokens), background: m.overflowed ? '#ef4444' : '#38bdf8' }} />
      </div>

      <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#cbd5e1', marginTop: 10, flexWrap: 'wrap' }}>
        <span><strong style={{ color: '#a855f7' }}>■</strong> System Rules ({m.systemTokens})</span>
        <span><strong style={{ color: '#22c55e' }}>■</strong> Compacted Checkpoint ({m.summaryTokens})</span>
        <span><strong style={{ color: '#38bdf8' }}>■</strong> Active Working Turns ({m.activeTokens})</span>
      </div>

      {mode === 'subagents' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginTop: 14, paddingTop: 12, borderTop: '1px solid #334155' }}>
          {m.subagents.map((s) => (
            <div key={s.name} style={{ background: '#0f172a', border: '1px solid #0284c7', borderRadius: 8, padding: 10, fontSize: 12 }}>
              <div style={{ fontWeight: 700, color: '#38bdf8' }}>{s.name}</div>
              <div style={{ color: '#cbd5e1', marginTop: 4 }}>Read {s.rawTokensRead.toLocaleString()} noisy tokens locally</div>
              <div style={{ color: '#4ade80' }}>Returned only {s.returnedSummaryTokens} summary tokens</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
