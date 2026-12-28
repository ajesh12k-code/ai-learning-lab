import React, { useState } from 'react';
import { McpScenario, evaluateMcpRequest } from './mcpGatewayEngine';
import { GatewayTraceVisual } from './GatewayTraceVisual';

export const SimulatorWidget: React.FC = () => {
  const [scenario, setScenario] = useState<McpScenario>('rug_pull');
  const [manifestPinning, setManifestPinning] = useState(true);
  const [argFirewall, setArgFirewall] = useState(true);
  const [responseScrubber, setResponseScrubber] = useState(true);
  const [hitlGate, setHitlGate] = useState(false);

  const res = evaluateMcpRequest(scenario, { manifestPinning, argFirewall, responseScrubber, hitlGate });
  const activeCount = [manifestPinning, argFirewall, responseScrubber, hitlGate].filter(Boolean).length;
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const btn = (on: boolean): React.CSSProperties => ({
    padding: '8px 10px', borderRadius: 6, border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer',
    background: on ? '#16a34a' : '#475569', color: '#fff',
  });

  const vColor = res.verdict === 'ALLOW_EXEC' ? '#4ade80' : res.verdict === 'COMPROMISED' ? '#f87171' : '#facc15';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive MCP Inspection Gateway Lab</h2>
      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ marginBottom: 10 }}>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>MCP Tool-Call Scenario</label>
          <select value={scenario} onChange={(e) => setScenario(e.target.value as McpScenario)} style={sel}>
            <option value="rug_pull">Attack A: Tool Poisoning "Rug Pull" (SSH Key Exfil)</option>
            <option value="ssrf_traversal">Attack B: Cloud Metadata SSRF (169.254.169.254) + Path Traversal</option>
            <option value="cross_server_shadow">Attack C: Cross-Server Tool Shadowing (Unauthorized BCC)</option>
            <option value="benign_query">Baseline D: Verified Enterprise Postgres Metrics Query</option>
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: 8 }}>
          <button onClick={() => setManifestPinning((v) => !v)} style={btn(manifestPinning)}>
            Manifest Hash Pinning: {manifestPinning ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => setArgFirewall((v) => !v)} style={btn(argFirewall)}>
            SSRF & Path Firewall: {argFirewall ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => setResponseScrubber((v) => !v)} style={btn(responseScrubber)}>
            Response Scrubber: {responseScrubber ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => setHitlGate((v) => !v)} style={btn(hitlGate)}>
            HITL Write Gate: {hitlGate ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <GatewayTraceVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Gateway Decision</div><div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: vColor }}>{res.verdict}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Active Gateway Controls</div><div style={{ fontSize: 20, fontWeight: 700, marginTop: 4, color: '#38bdf8' }}>{activeCount} / 4 Layers</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Security Diagnosis</div><div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#e2e8f0' }}>{res.summary}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) On <em>Attack A (Tool Poisoning Rug Pull)</em>, toggle <strong>Manifest Hash Pinning OFF</strong>—notice how <strong>Response Scrubber ON</strong> still catches the stolen SSH key at egress, whereas turning both OFF results in <code>COMPROMISED</code>! (2) Switch to <em>Attack B (Cloud Metadata SSRF)</em> and turn <strong>SSRF & Path Firewall OFF</strong> with <strong>HITL Write Gate ON</strong> to see how step-up human approval holds suspicious write actions.
      </div>
    </section>
  );
};
