import React from 'react';
import { LoopStep } from './agentLoopEngine';

export const TraceTimelineView: React.FC<{ steps: LoopStep[]; visibleCount: number }> = ({ steps, visibleCount }) => {
  const shown = steps.slice(0, visibleCount);
  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
      <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
        <strong>Execution Trace ({shown.length} of {steps.length} turns shown):</strong>
      </div>
      <div style={{ display: 'grid', gap: 10 }}>
        {shown.map((s) => (
          <div key={s.turn} style={{ background: '#0f172a', border: `1px solid ${s.isError ? '#ef4444' : s.toolName ? '#334155' : '#22c55e'}`, borderRadius: 8, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
              <span style={{ fontWeight: 700, color: s.toolName ? '#38bdf8' : '#4ade80' }}>
                Turn {s.turn}: {s.toolName ? `Tool Call -> ${s.toolName}` : 'Stop Reason: end_turn (Final Answer)'}
              </span>
              <span style={{ color: '#94a3b8' }}>+{s.tokensUsed} tokens</span>
            </div>
            <div style={{ fontSize: 12, color: '#cbd5e1', marginBottom: 4 }}><strong>Thought:</strong> {s.thought}</div>
            {s.toolName && (
              <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#facc15', marginBottom: 4 }}>
                Args: {s.toolArgs}
              </div>
            )}
            <div style={{ fontSize: 12, color: s.isError ? '#fca5a5' : '#a7f3d0' }}>
              <strong>{s.toolName ? 'Observation:' : 'Final Output:'}</strong> {s.observation}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
