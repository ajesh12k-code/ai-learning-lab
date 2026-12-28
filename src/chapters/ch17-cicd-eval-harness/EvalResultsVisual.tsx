import React from 'react';
import { CiCdEvalSummary } from './evalEngine';

export const EvalResultsVisual: React.FC<{ res: CiCdEvalSummary }> = ({ res }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
      <span><strong>Candidate:</strong> <span style={{ color: '#f8fafc' }}>{res.releaseLabel}</span></span>
      <span><strong>Telemetry Delta:</strong> <span style={{ color: '#38bdf8' }}>{res.latencyDelta} | {res.costDelta}</span></span>
    </div>

    <div style={{ display: 'grid', gap: 8 }}>
      {res.cases.map((c) => {
        const border = c.passed ? '#22c55e' : '#ef4444';
        return (
          <div key={c.id} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>
                {c.id} • {c.category}
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: border }}>
                Score: {c.score}% ({c.passed ? 'PASS' : 'FAIL'})
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>Prompt: "{c.prompt}"</div>
            <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#e2e8f0', background: '#1e293b', padding: '5px 8px', borderRadius: 5, marginBottom: 4 }}>
              Output: {c.candidateOutput}
            </div>
            <div style={{ fontSize: 12, color: c.passed ? '#a7f3d0' : '#fca5a5' }}>{c.judgeNote}</div>
          </div>
        );
      })}
    </div>
  </div>
);
