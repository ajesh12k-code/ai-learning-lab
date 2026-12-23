export type HarnessMode = 'raw' | 'compaction' | 'subagents';

export interface SubagentCard {
  name: string;
  rawTokensRead: number;
  returnedSummaryTokens: number;
  status: string;
}

export interface CompactionMetrics {
  systemTokens: number;
  summaryTokens: number;
  activeTokens: number;
  totalLeadTokens: number;
  peakPct: number;
  cumulativeBilledTokens: number;
  reasoningAccuracy: number;
  compactionCount: number;
  overflowed: boolean;
  subagents: SubagentCard[];
}

export function simulateHarnessMemory(
  mode: HarnessMode,
  filesInspected: number,
  thresholdPct: number,
  budgetTokens: number
): CompactionMetrics {
  const systemTokens = 800;
  const tokensPerFileStep = 1350;
  let current = systemTokens;
  let summaryTokens = 0;
  let cumulativeBilledTokens = 0;
  let compactionCount = 0;
  let peakTokens = systemTokens;
  let overflowed = false;

  const subagents: SubagentCard[] = [];

  if (mode === 'subagents') {
    const workers = [
      { name: 'Subagent 1: Codebase Search', share: 0.45 },
      { name: 'Subagent 2: Dependency & Test Audit', share: 0.35 },
    ];
    for (const w of workers) {
      const readTok = Math.round(filesInspected * w.share * tokensPerFileStep);
      const retTok = 260;
      cumulativeBilledTokens += readTok + retTok;
      subagents.push({ name: w.name, rawTokensRead: readTok, returnedSummaryTokens: retTok, status: 'Disposed after returning summary' });
    }
    const directFiles = Math.max(1, Math.round(filesInspected * 0.2));
    for (let i = 0; i < directFiles; i++) {
      current += 650;
      cumulativeBilledTokens += current;
    }
    current += subagents.reduce((acc, s) => acc + s.returnedSummaryTokens, 0);
    peakTokens = current;
  } else {
    const triggerLimit = Math.round((thresholdPct / 100) * budgetTokens);
    for (let i = 0; i < filesInspected; i++) {
      current += tokensPerFileStep;
      if (mode === 'compaction' && current >= triggerLimit) {
        compactionCount++;
        summaryTokens = Math.min(1800, summaryTokens + 420);
        current = systemTokens + summaryTokens + 950;
      }
      if (current > budgetTokens) overflowed = true;
      peakTokens = Math.max(peakTokens, current);
      cumulativeBilledTokens += Math.min(current, budgetTokens);
    }
  }

  const totalLeadTokens = Math.min(budgetTokens, current);
  const peakPct = Math.min(100, Math.round((peakTokens / budgetTokens) * 100));
  const activeTokens = Math.max(0, totalLeadTokens - systemTokens - summaryTokens);

  let reasoningAccuracy = 95;
  if (mode === 'raw') {
    reasoningAccuracy = overflowed ? 34 : Math.max(48, 96 - Math.round(peakPct * 0.45));
  } else if (mode === 'compaction') {
    reasoningAccuracy = Math.max(78, 93 - compactionCount * 3);
  } else {
    reasoningAccuracy = 94;
  }

  return {
    systemTokens, summaryTokens, activeTokens, totalLeadTokens, peakPct,
    cumulativeBilledTokens, reasoningAccuracy, compactionCount, overflowed, subagents,
  };
}
