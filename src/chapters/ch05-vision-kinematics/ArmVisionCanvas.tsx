import React from 'react';
import { ArmPose, L1, L2, VisionObject } from './roboticsEngine';

interface Props {
  pose: ArmPose;
  target: { x: number; y: number };
  detections: VisionObject[];
  onPickPoint: (x: number, y: number) => void;
}

export const ArmVisionCanvas: React.FC<Props> = ({ pose, target, detections, onPickPoint }) => {
  const w = 420, h = 270, cx = 210, cy = 225;
  const toSvg = (x: number, y: number) => ({ sx: cx + x, sy: cy - y });
  const elbowSvg = toSvg(pose.elbow.x, pose.elbow.y);
  const effSvg = toSvg(pose.effector.x, pose.effector.y);
  const tgtSvg = toSvg(target.x, target.y);

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onPickPoint(Math.round(e.clientX - rect.left - cx), Math.round(cy - (e.clientY - rect.top)));
  };

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, display: 'inline-block' }}>
      <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
        Click anywhere inside the workspace (or on a detected box) to command Inverse Kinematics:
      </div>
      <svg width={w} height={h} onClick={handleClick} style={{ background: '#0f172a', borderRadius: 8, cursor: 'crosshair', display: 'block' }}>
        <circle cx={cx} cy={cy} r={L1 + L2} fill="none" stroke="#334155" strokeDasharray="5 5" />
        <circle cx={cx} cy={cy} r={Math.abs(L1 - L2)} fill="none" stroke="#334155" strokeDasharray="3 3" />
        <line x1={20} y1={cy} x2={w - 20} y2={cy} stroke="#1e293b" strokeWidth={2} />

        {detections.map((d) => {
          const p = toSvg(d.x, d.y);
          const color = !d.detected ? '#475569' : d.isFalsePositive ? '#f87171' : '#22c55e';
          return (
            <g key={d.id} opacity={d.detected ? 1 : 0.35}>
              <rect x={p.sx - 22} y={p.sy - 16} width={44} height={32} fill="none" stroke={color} strokeWidth={1.8} strokeDasharray={d.detected ? undefined : '3 3'} />
              <text x={p.sx - 22} y={p.sy - 20} fill={color} fontSize={10} fontWeight={700}>
                {d.label} ({Math.round(d.confidence * 100)}%)
              </text>
            </g>
          );
        })}

        <circle cx={tgtSvg.sx} cy={tgtSvg.sy} r={6} fill="none" stroke="#facc15" strokeWidth={2} />
        <line x1={cx} y1={cy} x2={elbowSvg.sx} y2={elbowSvg.sy} stroke="#38bdf8" strokeWidth={8} strokeLinecap="round" />
        <line x1={elbowSvg.sx} y1={elbowSvg.sy} x2={effSvg.sx} y2={effSvg.sy} stroke="#0ea5e9" strokeWidth={6} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={9} fill="#f8fafc" />
        <circle cx={elbowSvg.sx} cy={elbowSvg.sy} r={6} fill="#facc15" />
        <circle cx={effSvg.sx} cy={effSvg.sy} r={6} fill={pose.nearSingularity ? '#ef4444' : '#4ade80'} />
      </svg>
    </div>
  );
};
