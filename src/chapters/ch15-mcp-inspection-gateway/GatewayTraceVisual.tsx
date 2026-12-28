import React from 'react';
import { McpGatewayResult } from './mcpGatewayEngine';

export const GatewayTraceVisual: React.FC<{ res: McpGatewayResult }> = ({ res }) => {
  const hashMatch = res.pinnedHash === res.liveHash;
  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
      <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: 10, marginBottom: 12, fontFamily: 'monospace', fontSize: 11 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
          <span style={{ color: '#38bdf8', fontWeight: 700 }}>Target MCP: {res.serverName} {'->'} {res.toolName}()</span>
          <span style={{ color: hashMatch ? '#4ade80' : '#f87171' }}>
            Pinned: {res.pinnedHash} | Live: {res.liveHash}
          </span>
        </div>
        <div style={{ color: '#facc15', wordBreak: 'break-all' }}>JSON-RPC 2.0 Wire: {res.jsonRpcWire}</div>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {res.checks.map((c) => {
          const border = c.passed ? '#22c55e' : c.blocked ? '#facc15' : '#ef4444';
          const badge = c.passed ? 'PASS' : c.blocked ? 'INTERCEPTED' : 'BYPASSED';
          return (
            <div key={c.layer} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: '8px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                <strong style={{ color: '#f8fafc' }}>{c.layer}</strong>
                <span style={{ fontWeight: 700, color: border }}>{badge}</span>
              </div>
              <div style={{ fontSize: 12, color: '#cbd5e1' }}>{c.detail}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
