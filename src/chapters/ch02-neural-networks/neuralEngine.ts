export type ActivationType = 'linear' | 'relu' | 'sigmoid';
export type DatasetType = 'linear' | 'noisy' | 'circle';
export interface DataPoint { x1: number; x2: number; label: 0 | 1; }
export interface NetState { hiddenSize: number; w1: number[]; w2: number[]; b1: number[]; v: number[]; b2: number; }

const sig = (z: number) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));
const act = (z: number, t: ActivationType) => (t === 'relu' ? Math.max(0, z) : t === 'sigmoid' ? sig(z) : z);
const dAct = (z: number, a: number, t: ActivationType) => (t === 'relu' ? (z > 0 ? 1 : 0) : t === 'sigmoid' ? a * (1 - a) : 1);

export function createDataset(type: DatasetType): DataPoint[] {
  return Array.from({ length: 48 }, (_, i) => {
    const x1 = ((i * 37) % 100) / 50 - 1;
    const x2 = ((i * 73 + 19) % 100) / 50 - 1;
    const jitter = ((i % 5) - 2) * 0.08;
    const label: 0 | 1 = type === 'linear' ? (x1 + x2 > 0 ? 1 : 0)
      : type === 'noisy' ? (x1 + 0.6 * x2 + jitter > 0 ? 1 : 0)
      : (x1 * x1 + x2 * x2 < 0.42 ? 1 : 0);
    return { x1, x2, label };
  });
}

export function initNet(hiddenSize: number): NetState {
  const rand = (s: number) => Math.sin(s * 12.9898) * 0.8;
  return {
    hiddenSize,
    w1: Array.from({ length: hiddenSize }, (_, i) => rand(i + 1)),
    w2: Array.from({ length: hiddenSize }, (_, i) => rand(i + 5)),
    b1: Array.from({ length: hiddenSize }, () => 0.1),
    v: Array.from({ length: hiddenSize }, (_, i) => (i % 2 === 0 ? 0.7 : -0.7)),
    b2: 0,
  };
}

export function predict(net: NetState, x1: number, x2: number, t: ActivationType): number {
  let zOut = net.b2;
  for (let j = 0; j < net.hiddenSize; j++) zOut += net.v[j] * act(net.w1[j] * x1 + net.w2[j] * x2 + net.b1[j], t);
  return sig(zOut);
}

export function trainEpochs(net: NetState, data: DataPoint[], lr: number, t: ActivationType, epochs: number): NetState {
  const n: NetState = { ...net, w1: [...net.w1], w2: [...net.w2], b1: [...net.b1], v: [...net.v] };
  for (let e = 0; e < epochs; e++) {
    for (const p of data) {
      const zs = Array.from({ length: n.hiddenSize }, (_, j) => n.w1[j] * p.x1 + n.w2[j] * p.x2 + n.b1[j]);
      const as = zs.map((z) => act(z, t));
      const yHat = sig(as.reduce((acc, a, j) => acc + n.v[j] * a, n.b2));
      const dOut = yHat - p.label;
      for (let j = 0; j < n.hiddenSize; j++) {
        const dH = dOut * n.v[j] * dAct(zs[j], as[j], t);
        n.v[j] -= lr * dOut * as[j]; n.w1[j] -= lr * dH * p.x1; n.w2[j] -= lr * dH * p.x2; n.b1[j] -= lr * dH;
      }
      n.b2 -= lr * dOut;
    }
  }
  return n;
}
