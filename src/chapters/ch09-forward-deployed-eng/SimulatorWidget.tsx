import React, { useState } from 'react';
import { CustomerDomain, simulateFdeDeployment } from './fdeEngine';
import { PipelineDiagramVisual } from './PipelineDiagramVisual';

export const SimulatorWidget: React.FC = () => {
  const [domain, setDomain] = useState<CustomerDomain>('hospital');
  const [schemaDrift, setSchemaDrift] = useState(true);
  const [messyPdf, setMessyPdf] = useState(true);
  const [dbTimeout, setDbTimeout] = useState(false);
  const [adapterLayer, setAdapterLayer] = useState(false);
  const [gracefulFallback, setGracefulFallback] = useState(false);
  const [rbacWrapper, setRbacWrapper] = useState(true);

  const res = simulateFdeDeployment({ domain, schemaDrift, messyPdf, dbTimeout, adapterLayer, gracefulFallback, rbacWrapper });
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const toggleBtn = (on: boolean, activeBg: string): React.CSSProperties => ({
    width: '100%', padding: '7px 10px', borderRadius: 6, border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer',
    background: on ? activeBg : '#334155', color: '#fff', marginBottom: 6, textAlign: 'left',
  });

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Customer Production Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Customer Environment</label>
          <select value={domain} onChange={(e) => setDomain(e.target.value as CustomerDomain)} style={sel}>
            <option value="hospital">Hospital Clinical IT (HL7 + PDFs)</option>
            <option value="bank">Nordic Retail Bank (Core DB + GDPR)</option>
            <option value="grid">Energy Grid Ops (SCADA + Manuals)</option>
          </select>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 8 }}>Simulate moving from a clean laptop demo into real customer infrastructure.</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Customer Data Chaos (Inject Faults)</div>
          <button onClick={() => setSchemaDrift((v) => !v)} style={toggleBtn(schemaDrift, '#d97706')}>Legacy Schema Drift: {schemaDrift ? 'ON' : 'OFF'}</button>
          <button onClick={() => setMessyPdf((v) => !v)} style={toggleBtn(messyPdf, '#d97706')}>Smudged OCR PDFs: {messyPdf ? 'ON' : 'OFF'}</button>
          <button onClick={() => setDbTimeout((v) => !v)} style={toggleBtn(dbTimeout, '#dc2626')}>On-Prem DB Timeout: {dbTimeout ? 'ON' : 'OFF'}</button>
        </div>
        <div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>FDE Production Hardening</div>
          <button onClick={() => setAdapterLayer((v) => !v)} style={toggleBtn(adapterLayer, '#16a34a')}>Canonical Schema Adapter: {adapterLayer ? 'ON' : 'OFF'}</button>
          <button onClick={() => setGracefulFallback((v) => !v)} style={toggleBtn(gracefulFallback, '#16a34a')}>Fallback + Human Queue: {gracefulFallback ? 'ON' : 'OFF'}</button>
          <button onClick={() => setRbacWrapper((v) => !v)} style={toggleBtn(rbacWrapper, '#0284c7')}>Customer RBAC Policy: {rbacWrapper ? 'ON' : 'OFF'}</button>
        </div>
      </div>

      <PipelineDiagramVisual stages={res.stages} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Production Reliability</div><div style={{ fontSize: 22, fontWeight: 700, color: res.prodReliability >= 90 ? '#4ade80' : res.prodReliability >= 65 ? '#facc15' : '#f87171' }}>{res.prodReliability}%</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>End-to-End Latency</div><div style={{ fontSize: 22, fontWeight: 700, color: '#38bdf8' }}>{res.latencyMs} ms</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Human Escalation Rate</div><div style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc' }}>{res.escalationRate}%</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Notice how the default Hospital setup crashes with a <code>KeyError</code> because Legacy Schema Drift is ON without an adapter. Enable <strong>Canonical Schema Adapter</strong> and <strong>Fallback + Human Queue</strong>, then toggle <strong>On-Prem DB Timeout ON</strong>—instead of crashing or hallucinating, the FDE architecture routes low-confidence cases safely to human staff.
      </div>
    </section>
  );
};
