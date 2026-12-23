import React, { useState } from 'react';
import { ActivationType, DatasetType, createDataset, initNet, predict, trainEpochs } from './neuralEngine';
import { DecisionBoundarySvg } from './DecisionBoundarySvg';

export const SimulatorWidget: React.FC = () => {
  const [dataset, setDataset] = useState<DatasetType>('circle');
  const [activation, setActivation] = useState<ActivationType>('relu');
  const [hiddenSize, setHiddenSize] = useState(4);
  const [lr, setLr] = useState(0.15);
  const [points, setPoints] = useState(() => createDataset('circle'));
  const [net, setNet] = useState(() => initNet(4));
  const [epochsRun, setEpochsRun] = useState(0);

  const resetAll = (d = dataset, h = hiddenSize) => { setPoints(createDataset(d)); setNet(initNet(h)); setEpochsRun(0); };
  const correct = points.filter((p) => (predict(net, p.x1, p.x2, activation) >= 0.5 ? 1 : 0) === p.label).length;
  const accuracy = Math.round((correct / points.length) * 100);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const btn: React.CSSProperties = { background: '#0284c7', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Parameter Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Data Pattern</label>
          <select value={dataset} onChange={(e) => { const d = e.target.value as DatasetType; setDataset(d); resetAll(d, hiddenSize); }} style={sel}>
            <option value="circle">Circle (Non-Linear)</option><option value="linear">Diagonal Split (Linear)</option><option value="noisy">Noisy Clusters</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Activation Function</label>
          <select value={activation} onChange={(e) => setActivation(e.target.value as ActivationType)} style={sel}>
            <option value="relu">ReLU (Piecewise Hinge)</option><option value="sigmoid">Sigmoid (Smooth Curve)</option><option value="linear">Linear (No Bending)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Hidden Neurons: <strong>{hiddenSize}</strong></label>
          <input type="range" min="1" max="6" step="1" value={hiddenSize} onChange={(e) => { const h = parseInt(e.target.value, 10); setHiddenSize(h); resetAll(dataset, h); }} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Learning Rate: <strong>{lr.toFixed(2)}</strong></label>
          <input type="range" min="0.02" max="0.80" step="0.02" value={lr} onChange={(e) => setLr(parseFloat(e.target.value))} style={{ width: '100%' }} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <button onClick={() => { setNet((n) => trainEpochs(n, points, lr, activation, 1)); setEpochsRun((e) => e + 1); }} style={btn}>Step +1 Epoch</button>
        <button onClick={() => { setNet((n) => trainEpochs(n, points, lr, activation, 60)); setEpochsRun((e) => e + 60); }} style={btn}>Train +60 Epochs</button>
        <button onClick={() => resetAll()} style={{ ...btn, background: '#334155' }}>Reset Weights</button>
      </div>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <DecisionBoundarySvg net={net} points={points} activation={activation} onAddPoint={(x1, x2, label) => setPoints((p) => [...p, { x1, x2, label }])} />
        <div style={{ flex: 1, minWidth: 240, display: 'grid', gap: 12 }}>
          <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Training Passes (Epochs)</div><div style={{ fontSize: 24, fontWeight: 700, color: '#38bdf8' }}>{epochsRun}</div></div>
          <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Classification Accuracy</div><div style={{ fontSize: 24, fontWeight: 700, color: accuracy >= 85 ? '#4ade80' : '#facc15' }}>{accuracy}%</div></div>
          <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
            <strong>Guided Experiment:</strong> Keep <em>Circle</em> selected, switch Activation to <strong>Linear</strong>, and click <em>Train +60 Epochs</em>. Accuracy gets stuck around 55% because a flat line cannot surround a circle! Switch back to <strong>ReLU</strong> and train again.
          </div>
        </div>
      </div>
    </section>
  );
};
