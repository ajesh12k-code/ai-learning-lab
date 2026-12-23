import React, { useState } from 'react';
import { PII_SAMPLES, PiiScenario, ProxyMode, runPiiProxy } from './piiEngine';
import { ProxyFlowVisual } from './ProxyFlowVisual';

export const SimulatorWidget: React.FC = () => {
  const [scenario, setScenario] = useState<PiiScenario>('banking');
  const [text, setText] = useState(PII_SAMPLES.banking);
  const [mode, setMode] = useState<ProxyMode>('deterministic');
  const [includeContact, setIncludeContact] = useState(true);
  const [proxyEnabled, setProxyEnabled] = useState(true);

  const res = runPiiProxy(text, mode, includeContact, proxyEnabled);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive PII Masking and Unmasking Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Enterprise Ticket</label>
          <select value={scenario} onChange={(e) => { const s = e.target.value as PiiScenario; setScenario(s); if (s !== 'custom') setText(PII_SAMPLES[s]); }} style={sel}>
            <option value="banking">Nordic Banking Dispute</option>
            <option value="healthcare">Hospital Billing Transfer</option>
            <option value="custom">Custom Editable Text</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Tokenization Strategy</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as ProxyMode)} style={sel}>
            <option value="deterministic">Deterministic UUID Vault</option>
            <option value="random">Random IDs (Breaks Linking)</option>
            <option value="redact">Irreversible [REDACTED]</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Detector Scope</label>
          <button onClick={() => setIncludeContact((v) => !v)} style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: includeContact ? '#0284c7' : '#d97706', color: '#fff' }}>
            {includeContact ? 'Gov/Bank IDs + Emails' : 'Gov/Bank IDs Only'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Middleware Status</label>
          <button onClick={() => setProxyEnabled((v) => !v)} style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: proxyEnabled ? '#16a34a' : '#dc2626', color: '#fff' }}>
            {proxyEnabled ? 'PII Proxy: ACTIVE' : 'PII Proxy: BYPASSED'}
          </button>
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <textarea rows={2} value={text} onChange={(e) => { setScenario('custom'); setText(e.target.value); }} style={{ ...sel, fontSize: 13, fontFamily: 'monospace' }} />
      </div>

      <ProxyFlowVisual res={res} proxyEnabled={proxyEnabled} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Raw PII Entities Leaked</div><div style={{ fontSize: 22, fontWeight: 700, color: res.leakedCount === 0 ? '#4ade80' : '#f87171' }}>{res.leakedCount} leaked</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Entity Cross-Reference</div><div style={{ fontSize: 16, fontWeight: 700, marginTop: 4, color: res.reasoningIntact ? '#4ade80' : '#facc15' }}>{res.reasoningIntact ? 'Intact (Linked)' : 'Broken Link'}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Vaulted Unique Entities</div><div style={{ fontSize: 22, fontWeight: 700, color: '#38bdf8' }}>{res.vault.length}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Switch Tokenization Strategy from <strong>Deterministic UUID Vault</strong> to <strong>Random IDs</strong>—notice how the LLM loses track that both SSN mentions refer to the same customer! Next, try <strong>Irreversible [REDACTED]</strong> to see how the final reply stays permanently redacted, and toggle <strong>Detector Scope</strong> to see how missing email rules leaks <code>anna@nordicbank.fi</code> to the cloud.
      </div>
    </section>
  );
};
