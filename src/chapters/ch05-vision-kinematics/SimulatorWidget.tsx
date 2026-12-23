import React, { useState } from 'react';
import { forwardKinematics, inverseKinematics, runVisionDetector } from './roboticsEngine';
import { ArmVisionCanvas } from './ArmVisionCanvas';

export const SimulatorWidget: React.FC = () => {
  const [mode, setMode] = useState<'ik' | 'fk'>('ik');
  const [target, setTarget] = useState({ x: 115, y: 78 });
  const [elbowUp, setElbowUp] = useState(true);
  const [manualT1, setManualT1] = useState(55);
  const [manualT2, setManualT2] = useState(-45);
  const [confThresh, setConfThresh] = useState(0.70);
  const [glareNoise, setGlareNoise] = useState(false);

  const pose = mode === 'ik' ? inverseKinematics(target.x, target.y, elbowUp) : forwardKinematics(manualT1, manualT2);
  const detections = runVisionDetector(confThresh, glareNoise);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Vision and Arm Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Control Mode</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as 'ik' | 'fk')} style={sel}>
            <option value="ik">Inverse Kinematics (Click Target)</option>
            <option value="fk">Forward Kinematics (Joint Angles)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            Vision Confidence Threshold: <strong>{Math.round(confThresh * 100)}%</strong>
          </label>
          <input type="range" min="0.25" max="0.95" step="0.05" value={confThresh} onChange={(e) => setConfThresh(parseFloat(e.target.value))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Camera Lighting</label>
          <button onClick={() => setGlareNoise((g) => !g)} style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: glareNoise ? '#d97706' : '#0284c7', color: '#fff' }}>
            {glareNoise ? 'Harsh Sunlight Glare' : 'Clear Studio Lighting'}
          </button>
        </div>
        {mode === 'ik' ? (
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>IK Branch Solution</label>
            <button onClick={() => setElbowUp((u) => !u)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #475569', background: '#0f172a', color: '#f8fafc', cursor: 'pointer' }}>
              {elbowUp ? 'Configuration: Elbow-Up' : 'Configuration: Elbow-Down'}
            </button>
          </div>
        ) : (
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 4 }}>Shoulder θ1 ({manualT1}°) / Elbow θ2 ({manualT2}°)</label>
            <input type="range" min="0" max="180" value={manualT1} onChange={(e) => setManualT1(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
            <input type="range" min="-150" max="150" value={manualT2} onChange={(e) => setManualT2(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: 12 }}>
        <ArmVisionCanvas pose={pose} target={mode === 'ik' ? target : pose.effector} detections={detections} onPickPoint={(x, y) => { setMode('ik'); setTarget({ x, y }); }} />
        <div style={{ flex: 1, minWidth: 240, display: 'grid', gap: 10 }}>
          <div style={card}>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Gripper Position (X, Y)</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#38bdf8' }}>({Math.round(pose.effector.x)}, {Math.round(pose.effector.y)}) mm</div>
          </div>
          <div style={card}>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Solved Motor Angles</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#f8fafc' }}>θ1: {pose.theta1Deg.toFixed(1)}° | θ2: {pose.theta2Deg.toFixed(1)}°</div>
          </div>
          <div style={card}>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Kinematic Safety Status</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4, color: pose.outOfReach || pose.nearSingularity ? '#f87171' : '#4ade80' }}>
              {pose.outOfReach ? 'Out of Reach (Clamped to Envelope)' : pose.nearSingularity ? 'Warning: Near Singularity Lock' : 'Nominal Reach Envelope'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Toggle <strong>Harsh Sunlight Glare</strong> and lower the Vision Threshold to <strong>50%</strong>—watch the camera falsely label <em>Leaf Shadow</em> in red! Next, click outside the dashed circle to trigger <strong>Out of Reach</strong> clamping, or click near the outer edge to see the gripper turn red at a <strong>Singularity</strong>.
      </div>
    </section>
  );
};
