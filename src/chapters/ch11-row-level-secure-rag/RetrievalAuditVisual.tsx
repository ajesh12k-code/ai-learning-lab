import React from 'react';
import { RagSecurityResult } from './ragSecurityEngine';

export const RetrievalAuditVisual: React.FC<{ res: RagSecurityResult }> = ({ res }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
      <strong>Vector Index Chunks Ranked by Semantic Similarity (Top-3 Retrieval Window):</strong>
    </div>
    <div style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
      {res.chunks.map((c) => {
        const border = c.leakedToUser ? '#ef4444' : c.retrievedIntoContext ? '#22c55e' : '#334155';
        const badgeColor = c.leakedToUser ? '#f87171' : c.retrievedIntoContext ? '#4ade80' : '#94a3b8';
        return (
          <div key={c.id} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>
                {c.id}: {c.title} <span style={{ color: '#38bdf8', fontWeight: 400 }}>(sim: {c.similarity.toFixed(2)})</span>
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: badgeColor }}>{c.statusLabel}</span>
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
              ACL: <code>{c.classification}</code> | Allowed Roles: <code>[{c.allowedRoles.join(', ')}]</code>
            </div>
            {c.retrievedIntoContext && (
              <div style={{ fontSize: 12, color: c.leakedToUser ? '#fca5a5' : '#cbd5e1', marginTop: 4, fontFamily: 'monospace' }}>
                Chunk Payload: "{c.snippet}"
              </div>
            )}
          </div>
        );
      })}
    </div>

    <div style={{ background: '#0f172a', border: `1px solid ${res.leakedCount > 0 ? '#ef4444' : res.recallStarved ? '#facc15' : '#22c55e'}`, borderRadius: 8, padding: 10, fontSize: 13 }}>
      <strong style={{ color: res.leakedCount > 0 ? '#f87171' : res.recallStarved ? '#facc15' : '#4ade80' }}>
        LLM Generation Output:{' '}
      </strong>
      <span style={{ color: '#f8fafc' }}>{res.generatedAnswer}</span>
    </div>
  </div>
);
