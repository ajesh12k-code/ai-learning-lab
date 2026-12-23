import React, { useState } from 'react';
import { HarnessMode, simulateHarnessMemory } from './compactionEngine';
import { MemoryTopologyVisual } from './MemoryTopologyVisual';

export const SimulatorWidget: React.FC = () => {
  const [mode, setMode] = useState<HarnessMode>('raw');
  const [filesInspected, setFilesInspected] = useState(14);
  const [thresholdPct, setThresholdPct] = useState(75);
  const [budget, setBudget] = useState(16000);

  const m = simulateHarnessMemory(mode, filesInspected, thresholdPct, budget);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Compaction and Subagent Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Harness Architecture</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as HarnessMode)} style={sel}>
            <option value="raw">A: Single Agent (No Compaction)</option>
            <option value="compaction">B: Rolling Context Compaction</option>
            <option value="subagents">C: Lead + Isolated Subagents</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Files Inspected: <strong>{filesInspected} files</strong></label>
          <input type="range" min="4" max="24" step="1" value={filesInspected} onChange={(e) => setFilesInspected(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Compaction Trigger: <strong>{thresholdPct}%</strong></label>
          <input type="range" min="50" max="90" step="5" disabled={mode !== 'compaction'} value={thresholdPct} onChange={(e) => setThresholdPct(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Lead Context Budget</label>
          <select value={budget} onChange={(e) => setBudget(parseInt(e.target.value, 10))} style={sel}>
            <option value={16000}>16,000 tokens</option>
            <option value={32000}>32,000 tokens</option>
          </select>
        </div>
      </div>

      <MemoryTopologyVisual m={m} budget={budget} mode={mode} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Cumulative Tokens Billed</div><div style={{ fontSize: 22, fontWeight: 700, color: '#38bdf8' }}>{m.cumulativeBilledTokens.toLocaleString()}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Reasoning Accuracy</div><div style={{ fontSize: 22, fontWeight: 700, color: m.reasoningAccuracy >= 85 ? '#4ade80' : '#f87171' }}>{m.reasoningAccuracy}%</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Compactions / Workers</div><div style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc' }}>{mode === 'subagents' ? `${m.subagents.length} Subagents` : `${m.compactionCount} Checkpoints`}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Set Files Inspected to <strong>18</strong> under <em>Mode A (No Compaction)</em>—watch the Lead Agent overflow 16,000 tokens, burn over 160,000 cumulative tokens, and drop to 34% accuracy! Switch to <em>Mode B (Rolling Compaction)</em> to contain memory, then switch to <em>Mode C (Isolated Subagents)</em> to cut billed tokens by over 75% while keeping Lead accuracy at 94%.
      </div>
    </section>
  );
};
