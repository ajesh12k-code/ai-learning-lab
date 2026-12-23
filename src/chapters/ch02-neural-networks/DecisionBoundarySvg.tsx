import React from 'react';
import { ActivationType, DataPoint, NetState, predict } from './neuralEngine';

interface Props {
  net: NetState;
  points: DataPoint[];
  activation: ActivationType;
  onAddPoint: (x1: number, x2: number, label: 0 | 1) => void;
}

export const DecisionBoundarySvg: React.FC<Props> = ({ net, points, activation, onAddPoint }) => {
  const cells = 20, size = 280, step = size / cells;
  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x1 = ((e.clientX - rect.left) / size) * 2 - 1;
    const x2 = 1 - ((e.clientY - rect.top) / size) * 2;
    onAddPoint(x1, x2, e.shiftKey ? 0 : 1);
  };

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, display: 'inline-block' }}>
      <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
        Click to add <strong style={{ color: '#fb923c' }}>Orange (1)</strong> or Shift+Click for <strong style={{ color: '#38bdf8' }}>Blue (0)</strong>:
      </div>
      <svg width={size} height={size} onClick={handleClick} style={{ borderRadius: 8, cursor: 'crosshair', display: 'block' }}>
        {Array.from({ length: cells }).map((_, r) =>
          Array.from({ length: cells }).map((__, c) => {
            const p = predict(net, -1 + (c + 0.5) * (2 / cells), 1 - (r + 0.5) * (2 / cells), activation);
            const fill = p > 0.5 ? `rgba(249, 115, 22, ${0.15 + (p - 0.5) * 0.7})` : `rgba(14, 165, 233, ${0.15 + (0.5 - p) * 0.7})`;
            return <rect key={`${r}-${c}`} x={c * step} y={r * step} width={step + 0.5} height={step + 0.5} fill={fill} />;
          })
        )}
        {points.map((pt, idx) => (
          <circle key={idx} cx={((pt.x1 + 1) / 2) * size} cy={((1 - pt.x2) / 2) * size} r={4.5} fill={pt.label === 1 ? '#fb923c' : '#38bdf8'} stroke="#0f172a" strokeWidth={1.5} />
        ))}
      </svg>
    </div>
  );
};
