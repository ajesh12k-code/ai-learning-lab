export type PromptPresetId = 'finance' | 'river' | 'robotics';

export interface TokenItem { text: string; id: number; attention: number; }
export interface CandidateToken { token: string; logit: number; prob: number; kept: boolean; }

export const PROMPT_PRESETS: Record<PromptPresetId, { label: string; text: string; focusWords: string[]; candidates: { token: string; logit: number }[] }> = {
  finance: {
    label: 'Context A: Financial Bank',
    text: 'The bank approved my mortgage',
    focusWords: ['bank', 'approved', 'mortgage'],
    candidates: [
      { token: ' loan', logit: 4.4 }, { token: ' application', logit: 3.7 }, { token: ' rate', logit: 2.3 },
      { token: ' today', logit: 1.4 }, { token: ' quickly', logit: 0.6 }, { token: ' sandwich', logit: -1.8 },
    ],
  },
  river: {
    label: 'Context B: River Bank',
    text: 'Heavy rain overflowed the river bank',
    focusWords: ['rain', 'overflowed', 'river', 'bank'],
    candidates: [
      { token: ' flooding', logit: 4.3 }, { token: ' waters', logit: 3.5 }, { token: ' erosion', logit: 2.1 },
      { token: ' nearby', logit: 1.2 }, { token: ' mud', logit: 0.5 }, { token: ' mortgage', logit: -1.9 },
    ],
  },
  robotics: {
    label: 'Context C: Robotics Control',
    text: 'The robot arm stopped before hitting the',
    focusWords: ['robot', 'arm', 'stopped', 'hitting'],
    candidates: [
      { token: ' obstacle', logit: 4.5 }, { token: ' wall', logit: 3.6 }, { token: ' table', logit: 2.5 },
      { token: ' sensor', logit: 1.1 }, { token: ' floor', logit: 0.4 }, { token: ' poem', logit: -2.0 },
    ],
  },
};

export function tokenizeText(text: string, preset: PromptPresetId): TokenItem[] {
  const focus = PROMPT_PRESETS[preset].focusWords;
  const rawParts = text.trim().split(/(\s+)/).filter((p) => p.trim().length > 0);
  const tokens: TokenItem[] = [];
  rawParts.forEach((word) => {
    const clean = word.toLowerCase().replace(/[^a-z]/g, '');
    const isFocus = focus.includes(clean);
    if (word.length > 7) {
      const mid = Math.ceil(word.length * 0.6);
      tokens.push({ text: word.slice(0, mid), id: 1402 + word.charCodeAt(0) * 7, attention: isFocus ? 0.85 : 0.25 });
      tokens.push({ text: word.slice(mid), id: 8810 + word.charCodeAt(mid) * 3, attention: isFocus ? 0.65 : 0.15 });
    } else {
      const hash = word.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 19, 300);
      tokens.push({ text: word, id: hash % 50000, attention: isFocus ? 0.92 : 0.22 });
    }
  });
  return tokens;
}

export function computeDistribution(preset: PromptPresetId, temp: number, topK: number): CandidateToken[] {
  const t = Math.max(0.05, temp);
  const raw = PROMPT_PRESETS[preset].candidates;
  const scaled = raw.map((c, idx) => ({ ...c, kept: idx < topK, val: idx < topK ? Math.exp(c.logit / t) : 0 }));
  const sum = scaled.reduce((acc, s) => acc + s.val, 0) || 1;
  return scaled.map((s) => ({ token: s.token, logit: s.logit, kept: s.kept, prob: s.kept ? s.val / sum : 0 }));
}
