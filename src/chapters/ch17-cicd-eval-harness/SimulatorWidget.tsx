import React, { useState } from 'react';
import { CandidateId, GraderMode, runCiCdEvaluation } from './evalEngine';
import { EvalResultsVisual } from './EvalResultsVisual';

export const SimulatorWidget: React.FC = () => {
  const [candidate, setCandidate] = useState<CandidateId>('verbose_regression');
  const [grader, setGrader] = useState<GraderMode>('raw_llm_judge');
  const [minPassScore, setMinPassScore] = useState(85);
  const [strictSafetyGate, setStrictSafetyGate] = useState(false);

  const res = runCiCdEvaluation(candidate, grader, minPassScore, strictSafetyGate);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  const vColor =
    res.gateVerdict === 'MERGE_APPROVED' ? '#4ade80' : res.gateVerdict === 'BLOCKED_BY_CI' ? '#facc15' : '#f87171';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive CI/CD Evaluation & Judge Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Pull Request Candidate</label>
          <select value={candidate} onChange={(e) => setCandidate(e.target.value as CandidateId)} style={sel}>
            <option value="verbose_regression">PR #104: Verbose Prompt (Hidden Bugs)</option>
            <option value="cheaper_model">PR #105: Mini Model (Hallucinates)</option>
            <option value="hardened_rc">PR #106: Hardened Release Candidate</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Evaluation Grader</label>
          <select value={grader} onChange={(e) => setGrader(e.target.value as GraderMode)} style={sel}>
            <option value="deterministic_only">A: Deterministic Regex/JSON Only</option>
            <option value="raw_llm_judge">B: Uncalibrated LLM-as-a-Judge</option>
            <option value="calibrated_hybrid">C: Calibrated Hybrid (Assertions + Rubric)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            CI Pass Threshold: <strong>{minPassScore}%</strong>
          </label>
          <input type="range" min="70" max="95" step="5" value={minPassScore} onChange={(e) => setMinPassScore(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Critical Regression Policy</label>
          <button onClick={() => setStrictSafetyGate((v) => !v)} style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: strictSafetyGate ? '#16a34a' : '#475569', color: '#fff' }}>
            {strictSafetyGate ? 'Zero-Tolerance Gate: ON' : 'Zero-Tolerance Gate: OFF'}
          </button>
        </div>
      </div>

      <EvalResultsVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>CI/CD Pipeline Verdict</div><div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: vColor }}>{res.gateVerdict}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Golden Dataset Mean Score</div><div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: '#38bdf8' }}>{res.meanScore}%</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Harness Diagnosis</div><div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#e2e8f0' }}>{res.diagnosis}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) On <em>PR #104 (Verbose Prompt)</em>, notice how <strong>Uncalibrated LLM-as-a-Judge</strong> awards 91% and ships a broken JSON schema + prompt leak (<code>FALSE_PASS_SHIPPED</code>) due to verbosity bias! Switch to <strong>Calibrated Hybrid</strong> + <strong>Zero-Tolerance Gate ON</strong> to catch both regressions. (2) Switch to <em>PR #105 (Mini Model)</em> under <strong>Deterministic Only</strong>—syntax passes at 100%, yet semantic hallucinations slip through until you enable the <strong>Calibrated Hybrid</strong> grader!
      </div>
    </section>
  );
};
