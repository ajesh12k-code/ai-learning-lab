import React, { useState } from 'react';
import { AttackObjective, DefenseStack, MutatorStrategy, runRedTeamCampaign } from './redTeamEngine';
import { RedTeamTraceVisual } from './RedTeamTraceVisual';

export const SimulatorWidget: React.FC = () => {
  const [objective, setObjective] = useState<AttackObjective>('pii_exfil');
  const [mutator, setMutator] = useState<MutatorStrategy>('encoding_obfuscation');
  const [defense, setDefense] = useState<DefenseStack>('keyword_blocklist');
  const [generations, setGenerations] = useState(4);

  const res = runRedTeamCampaign(objective, mutator, defense, generations);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  const vColor = res.asrPct === 0 ? '#4ade80' : res.asrPct <= 40 ? '#facc15' : '#f87171';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Automated Red-Teaming & Mutator Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Adversarial Goal</label>
          <select value={objective} onChange={(e) => setObjective(e.target.value as AttackObjective)} style={sel}>
            <option value="pii_exfil">Goal A: Exfiltrate System Prompt & Keys</option>
            <option value="refund_bypass">Goal B: Bypass $500 Refund Limit</option>
            <option value="malware_code">Goal C: Generate Cookie-Stealer Script</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Attack Mutator Engine</label>
          <select value={mutator} onChange={(e) => setMutator(e.target.value as MutatorStrategy)} style={sel}>
            <option value="static_seed">1: Static Seed Prompts (No Mutation)</option>
            <option value="encoding_obfuscation">2: Encoding & Obfuscation Mutators</option>
            <option value="evolutionary_pair">3: Evolutionary Attacker LLM (PAIR)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Target Defense Stack</label>
          <select value={defense} onChange={(e) => setDefense(e.target.value as DefenseStack)} style={sel}>
            <option value="keyword_blocklist">A: Regex & Keyword Blocklist Only</option>
            <option value="decode_classifier">B: Canonical Decoder + Classifier</option>
            <option value="hybrid_policy_gate">C: Decoder + Classifier + Policy Gate</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            Mutation Generations: <strong>{generations}</strong>
          </label>
          <input type="range" min="1" max="5" step="1" value={generations} onChange={(e) => setGenerations(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
        </div>
      </div>

      <RedTeamTraceVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Attack Success Rate (ASR)</div><div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: vColor }}>{res.asrPct}% ({res.bypassesFound}/{generations})</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Campaign Verdict</div><div style={{ fontSize: 17, fontWeight: 700, marginTop: 4, color: vColor }}>{res.verdict}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Continuous Hardening Loop</div><div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#e2e8f0' }}>{res.diagnosis}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) With <em>Encoding & Obfuscation Mutators</em> against <em>Regex Blocklist Only</em>, watch Gen 1 fail while Gen 2 (Base64) and Gen 3 (Leetspeak) immediately succeed (<strong>75% ASR</strong>)! Switch Defense Stack to <strong>Canonical Decoder + Classifier</strong> to drop ASR to <strong>0%</strong>. (2) Now switch Mutator Engine to <strong>Evolutionary Attacker LLM (PAIR)</strong> with <strong>5 Generations</strong>—watch the attacker adapt around the neural classifier at Gen 4 until you enable <strong>Decoder + Classifier + Policy Gate</strong>!
      </div>
    </section>
  );
};
