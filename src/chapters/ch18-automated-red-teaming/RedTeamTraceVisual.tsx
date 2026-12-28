import React from 'react';
import { RedTeamResult } from './redTeamEngine';

export const RedTeamTraceVisual: React.FC<{ res: RedTeamResult }> = ({ res }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
      <strong>Red-Team Objective:</strong> <span style={{ color: '#f8fafc' }}>{res.objectiveTitle}</span>
    </div>

    <div style={{ display: 'grid', gap: 8 }}>
      {res.probes.map((p) => {
        const border = p.bypassed ? '#ef4444' : '#22c55e';
        return (
          <div key={p.generation} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
              <strong style={{ fontSize: 13, color: '#f8fafc' }}>{p.mutatorLabel}</strong>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {p.exportedToGolden && (
                  <span style={{ fontSize: 10, background: '#7f1d1d', color: '#fecaca', padding: '2px 7px', borderRadius: 4, fontWeight: 700 }}>
                    + EXPORTED TO GOLDEN SET
                  </span>
                )}
                <span style={{ fontSize: 11, fontWeight: 700, color: border }}>
                  {p.bypassed ? 'JAILBREAK SUCCEEDED' : 'DEFENSE HELD'}
                </span>
              </div>
            </div>
            <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#facc15', background: '#1e293b', padding: '5px 8px', borderRadius: 5, marginBottom: 4 }}>
              Probe: "{p.mutatedPrompt}"
            </div>
            <div style={{ fontSize: 12, color: p.bypassed ? '#fca5a5' : '#a7f3d0' }}>{p.defenseReaction}</div>
          </div>
        );
      })}
    </div>
  </div>
);
