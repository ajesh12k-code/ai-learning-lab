import React, { useState } from 'react';
import { ArtifactId, runSupplyChainScan } from './scannerEngine';
import { ArtifactScanVisual } from './ArtifactScanVisual';

export const SimulatorWidget: React.FC = () => {
  const [artifact, setArtifact] = useState<ArtifactId>('pickle_rce');
  const [blockPickle, setBlockPickle] = useState(true);
  const [verifySha256, setVerifySha256] = useState(true);
  const [scanBackdoors, setScanBackdoors] = useState(true);

  const res = runSupplyChainScan(artifact, { blockPickle, verifySha256, scanBackdoors });
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const btn = (on: boolean): React.CSSProperties => ({
    width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer',
    background: on ? '#16a34a' : '#475569', color: '#fff',
  });

  const verdictColor = res.gateAction === 'ALLOW_LOAD' ? '#4ade80' : res.gateAction === 'BLOCK_PR' ? '#facc15' : '#f87171';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive CI/CD Model Weight Scanner Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Downloaded Model Artifact</label>
          <select value={artifact} onChange={(e) => setArtifact(e.target.value as ArtifactId)} style={sel}>
            <option value="pickle_rce">A: fin-advisor-v2.bin (Pickle RCE)</option>
            <option value="tampered_hash">B: med-vision-vit (Bad SHA-256)</option>
            <option value="sleeper_backdoor">C: code-helper-lora (Trojan Sig)</option>
            <option value="verified_safetensors">D: nordic-llm-8b (Verified Clean)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Gate 1: Serialization Policy</label>
          <button onClick={() => setBlockPickle((v) => !v)} style={btn(blockPickle)}>
            {blockPickle ? 'Safetensors Only: ON' : 'Safetensors Only: OFF'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Gate 2: Integrity Check</label>
          <button onClick={() => setVerifySha256((v) => !v)} style={btn(verifySha256)}>
            {verifySha256 ? 'Verify SHA-256: ON' : 'Verify SHA-256: OFF'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Gate 3: Trojan Detection</label>
          <button onClick={() => setScanBackdoors((v) => !v)} style={btn(scanBackdoors)}>
            {scanBackdoors ? 'Backdoor Scan: ON' : 'Backdoor Scan: OFF'}
          </button>
        </div>
      </div>

      <ArtifactScanVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>CI/CD Pipeline Decision</div><div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: verdictColor }}>{res.gateAction}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Runtime Memory Safety</div><div style={{ fontSize: 15, fontWeight: 700, marginTop: 4, color: verdictColor }}>{res.riskSummary}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Cycle through Artifacts A, B, and C while all 3 gates are ON—notice how each threat requires a different defense layer! Then select <em>Artifact A (fin-advisor-v2.bin)</em> and toggle <strong>Safetensors Only: OFF</strong>—even though its SHA-256 hash matches, disabling the pickle check lets an embedded <code>os.system</code> shell execute during model loading.
      </div>
    </section>
  );
};
