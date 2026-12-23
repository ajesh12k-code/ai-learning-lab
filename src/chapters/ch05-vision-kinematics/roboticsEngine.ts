export const L1 = 105;
export const L2 = 85;

export interface ArmPose {
  theta1Deg: number;
  theta2Deg: number;
  elbow: { x: number; y: number };
  effector: { x: number; y: number };
  outOfReach: boolean;
  nearSingularity: boolean;
}

export interface VisionObject {
  id: string;
  label: string;
  x: number;
  y: number;
  isFalsePositive: boolean;
  confidence: number;
  detected: boolean;
}

const deg2rad = (d: number) => (d * Math.PI) / 180;
const rad2deg = (r: number) => (r * 180) / Math.PI;

export function forwardKinematics(theta1Deg: number, theta2Deg: number): ArmPose {
  const r1 = deg2rad(theta1Deg);
  const r2 = deg2rad(theta2Deg);
  const elbow = { x: L1 * Math.cos(r1), y: L1 * Math.sin(r1) };
  const effector = { x: elbow.x + L2 * Math.cos(r1 + r2), y: elbow.y + L2 * Math.sin(r1 + r2) };
  const nearSingularity = Math.abs(Math.sin(r2)) < 0.14;
  return { theta1Deg, theta2Deg, elbow, effector, outOfReach: false, nearSingularity };
}

export function inverseKinematics(tx: number, ty: number, elbowUp: boolean): ArmPose {
  const dist = Math.hypot(tx, ty);
  const maxR = L1 + L2 - 1;
  const minR = Math.abs(L1 - L2) + 1;
  const outOfReach = dist > maxR || dist < minR;
  const clampedD = Math.min(maxR, Math.max(minR, dist));
  const scale = dist > 0.001 ? clampedD / dist : 1;
  const cx = tx * scale;
  const cy = ty * scale;

  const cos2 = Math.max(-1, Math.min(1, (cx * cx + cy * cy - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
  const r2 = (elbowUp ? -1 : 1) * Math.acos(cos2);
  const r1 = Math.atan2(cy, cx) - Math.atan2(L2 * Math.sin(r2), L1 + L2 * Math.cos(r2));
  const pose = forwardKinematics(rad2deg(r1), rad2deg(r2));
  return { ...pose, outOfReach };
}

export function runVisionDetector(threshold: number, glareNoise: boolean): VisionObject[] {
  const items = [
    { id: 'crop-a', label: 'Target Item A', x: 115, y: 78, isFalsePositive: false, confidence: glareNoise ? 0.76 : 0.92 },
    { id: 'crop-b', label: 'Target Item B', x: -108, y: 84, isFalsePositive: false, confidence: glareNoise ? 0.67 : 0.85 },
    { id: 'clutter', label: 'Leaf Shadow', x: 32, y: 132, isFalsePositive: true, confidence: glareNoise ? 0.58 : 0.34 },
  ];
  return items.map((item) => ({ ...item, detected: item.confidence >= threshold }));
}
