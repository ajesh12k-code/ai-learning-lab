import React, { useState } from 'react';
import { MemoryStrategy, simulateMemory } from './memoryEngine';
import { MemoryDeskVisual } from './MemoryDeskVisual';

export const SimulatorWidget: React.FC = () => {
  const [turns, setTurns] = useState(18);
  const [windowLimit, setWindowLimit] = useState(8192);
  const [kvCacheOn, setKvCacheOn] = useState(true);
  const [strategy, setStrategy] = useState<MemoryStrategy>('full');

  const m = simulateMemory(turns, windowLimit, kvCacheOn, strategy);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Parameter Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Conversation Turns: <strong>{turns}</strong></label>
          <input type="range" min="2" max="45" step="1" value={turns} onChange={(e) => setTurns(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
          <div style={{ fontSize: 11, color: '#94a3b8' }}>~320 tokens per back-and-forth turn</div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Context Window Limit</label>
          <select value={windowLimit} onChange={(e) => setWindowLimit(parseInt(e.target.value, 10))} style={sel}>
            <option value={4096}>4,096 tokens (Small / Edge)</option>
            <option value={8192}>8,192 tokens (Standard)</option>
            <option value={32768}>32,768 tokens (Long Context)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Memory Strategy</label>
          <select value={strategy} onChange={(e) => setStrategy(e.target.value as MemoryStrategy)} style={sel}>
            <option value="full">Full History (Drop Oldest)</option>
            <option value="sliding">Sliding Window + Summary</option>
            <option value="rag">Vector RAG (Top-K Retrieval)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>GPU KV Cache</label>
          <button
            onClick={() => setKvCacheOn((v) => !v)}
            style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: kvCacheOn ? '#0284c7' : '#475569', color: '#fff' }}
          >
            {kvCacheOn ? 'KV Cache: ON (Fast)' : 'KV Cache: OFF (Recompute)'}
          </button>
        </div>
      </div>

      <MemoryDeskVisual m={m} windowLimit={windowLimit} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Time Per Token (Latency)</div><div style={{ fontSize: 22, fontWeight: 700, color: m.latencyMs < 60 ? '#4ade80' : '#f87171' }}>{m.latencyMs} ms</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>GPU KV Cache VRAM</div><div style={{ fontSize: 22, fontWeight: 700, color: '#38bdf8' }}>{(m.kvVramMb / 1024).toFixed(2)} GB</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Fact Recall Accuracy</div><div style={{ fontSize: 22, fontWeight: 700, color: m.recallScore >= 85 ? '#4ade80' : '#facc15' }}>{m.recallScore}%</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Set Context Limit to <strong>32,768</strong>, Turns to <strong>45</strong>, and toggle <strong>KV Cache OFF</strong>—watch latency spike above 180 ms/token! Turn KV Cache back <strong>ON</strong> to restore ~70 ms speed, then switch Memory Strategy to <strong>Vector RAG</strong> to shrink GPU VRAM usage by over 80% while boosting Fact Recall to 94%.
      </div>
    </section>
  );
};
