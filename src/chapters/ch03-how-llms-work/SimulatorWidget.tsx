import React, { useState } from 'react';
import { PROMPT_PRESETS, PromptPresetId, computeDistribution, tokenizeText } from './llmEngine';
import { TokenAttentionView } from './TokenAttentionView';

export const SimulatorWidget: React.FC = () => {
  const [preset, setPreset] = useState<PromptPresetId>('finance');
  const [customText, setCustomText] = useState(PROMPT_PRESETS.finance.text);
  const [temp, setTemp] = useState(0.7);
  const [topK, setTopK] = useState(4);
  const [sampledWord, setSampledWord] = useState<string | null>(null);

  const tokens = tokenizeText(customText, preset);
  const dist = computeDistribution(preset, temp, topK);

  const rollToken = () => {
    const r = Math.random();
    let acc = 0;
    for (const c of dist) {
      acc += c.prob;
      if (r <= acc && c.kept) { setSampledWord(c.token); return; }
    }
    setSampledWord(dist[0].token);
  };

  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Parameter Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Context Scenario</label>
          <select value={preset} onChange={(e) => { const p = e.target.value as PromptPresetId; setPreset(p); setCustomText(PROMPT_PRESETS[p].text); setSampledWord(null); }} style={sel}>
            <option value="finance">Context A: Financial Bank</option>
            <option value="river">Context B: River Bank</option>
            <option value="robotics">Context C: Robotics Control</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Temperature (T): <strong>{temp.toFixed(2)}</strong></label>
          <input type="range" min="0.1" max="2.0" step="0.1" value={temp} onChange={(e) => setTemp(parseFloat(e.target.value))} style={{ width: '100%' }} />
          <div style={{ fontSize: 11, color: '#94a3b8' }}>0.1 = Robotic | 0.7 = Balanced | 2.0 = Chaotic</div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Top-K Cutoff: <strong>{topK} tokens</strong></label>
          <input type="range" min="1" max="6" step="1" value={topK} onChange={(e) => setTopK(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Blocks low-probability tail words</div>
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <input value={customText} onChange={(e) => setCustomText(e.target.value)} style={{ ...sel, fontSize: 14 }} placeholder="Edit prompt text to watch sub-word tokenization..." />
      </div>

      <TokenAttentionView tokens={tokens} />

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 12, color: '#94a3b8' }}><strong>Step B — Next-Token Probability Distribution:</strong></span>
          <button onClick={rollToken} style={{ background: '#0284c7', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            Sample Next Token {sampledWord ? `-> "${sampledWord.trim()}"` : ''}
          </button>
        </div>
        {dist.map((c) => (
          <div key={c.token} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, opacity: c.kept ? 1 : 0.45 }}>
            <div style={{ width: 105, fontSize: 13, fontWeight: 600, color: '#f8fafc' }}>"{c.token.trim()}"</div>
            <div style={{ flex: 1, background: '#0f172a', height: 18, borderRadius: 6, overflow: 'hidden' }}>
              <div style={{ width: `${Math.round(c.prob * 100)}%`, height: '100%', background: c.kept ? '#38bdf8' : '#475569' }} />
            </div>
            <div style={{ width: 95, fontSize: 12, textAlign: 'right', color: c.kept ? '#e2e8f0' : '#f87171' }}>
              {c.kept ? `${(c.prob * 100).toFixed(1)}%` : 'Cut by Top-K'}
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Compare <em>Context A (Financial Bank)</em> vs <em>Context B (River Bank)</em>—notice how Self-Attention shifts the top prediction from <strong>"loan"</strong> to <strong>"flooding"</strong>. Then raise Temperature to <strong>2.0</strong> and Top-K to <strong>6</strong> to see how silly words like <em>"sandwich"</em> gain real probability (a core cause of hallucinations).
      </div>
    </section>
  );
};
