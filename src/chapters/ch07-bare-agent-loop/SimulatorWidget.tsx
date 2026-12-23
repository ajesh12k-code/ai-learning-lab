import React, { useState } from 'react';
import { ScenarioId, simulateAgentLoop } from './agentLoopEngine';
import { TraceTimelineView } from './TraceTimelineView';

export const SimulatorWidget: React.FC = () => {
  const [scenario, setScenario] = useState<ScenarioId>('bugfix');
  const [maxTurns, setMaxTurns] = useState(6);
  const [injectError, setInjectError] = useState(false);
  const [loopBreaker, setLoopBreaker] = useState(true);
  const [stepLimit, setStepLimit] = useState(99);

  const res = simulateAgentLoop(scenario, maxTurns, injectError, loopBreaker);
  const shownCount = Math.min(res.steps.length, stepLimit);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const btn: React.CSSProperties = { background: '#0284c7', color: '#fff', border: 'none', borderRadius: 6, padding: '7px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer' };

  const statusColor = res.status === 'completed' ? '#4ade80' : res.status === 'loop_halted' ? '#facc15' : '#f87171';
  const statusLabel = res.status === 'completed' ? 'Completed (end_turn)' : res.status === 'loop_halted' ? 'Halted (Loop Breaker)' : 'Aborted (Max Turns)';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Agent Harness Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Agent Task</label>
          <select value={scenario} onChange={(e) => { setScenario(e.target.value as ScenarioId); setStepLimit(99); }} style={sel}>
            <option value="bugfix">Task A: Fix Failing Unit Test</option>
            <option value="flaky_api">Task B: Flaky Database Query</option>
            <option value="hotfix">Task C: 6-Step Staging Hotfix</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Max Turns Cap: <strong>{maxTurns}</strong></label>
          <input type="range" min="2" max="10" step="1" value={maxTurns} onChange={(e) => { setMaxTurns(parseInt(e.target.value, 10)); setStepLimit(99); }} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Environment Faults</label>
          <button onClick={() => { setInjectError((v) => !v); setStepLimit(99); }} style={{ ...btn, width: '100%', background: injectError ? '#d97706' : '#334155' }}>
            {injectError ? 'Tool Error: INJECTED' : 'Tool Error: OFF'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Duplicate Call Guard</label>
          <button onClick={() => { setLoopBreaker((v) => !v); setStepLimit(99); }} style={{ ...btn, width: '100%', background: loopBreaker ? '#16a34a' : '#475569' }}>
            {loopBreaker ? 'Loop Breaker: ON' : 'Loop Breaker: OFF'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <button onClick={() => setStepLimit(1)} style={{ ...btn, background: '#334155' }}>Step from Turn 1</button>
        <button onClick={() => setStepLimit((c) => Math.min(res.steps.length, c + 1))} style={btn}>Next Turn (+1)</button>
        <button onClick={() => setStepLimit(99)} style={{ ...btn, background: '#0369a1' }}>Run All Turns</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 14 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Loop Exit State</div><div style={{ fontSize: 16, fontWeight: 700, marginTop: 4, color: statusColor }}>{statusLabel}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Turns Executed</div><div style={{ fontSize: 22, fontWeight: 700, color: '#38bdf8' }}>{res.steps.length} / {maxTurns}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Total Tokens Consumed</div><div style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc' }}>{res.totalTokens.toLocaleString()}</div></div>
      </div>

      <TraceTimelineView steps={res.steps} visibleCount={shownCount} />

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) Select <em>Task A (Fix Failing Unit Test)</em> and turn <strong>Tool Error: INJECTED</strong>—watch Turn 2 fail on <code>.env.test</code> and Turn 3 self-correct by reading <code>login.ts</code>! (2) Switch to <em>Task B (Flaky Database Query)</em> with Tool Error ON and toggle <strong>Loop Breaker OFF vs ON</strong> to see how duplicate-call detection saves tokens during an outage.
      </div>
    </section>
  );
};
