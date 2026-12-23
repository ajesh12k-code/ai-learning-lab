export type MemoryStrategy = 'full' | 'sliding' | 'rag';

export interface MemoryMetrics {
  totalGeneratedTokens: number;
  activeTokens: number;
  evictedTokens: number;
  systemTokens: number;
  memoryTokens: number;
  recentTokens: number;
  kvVramMb: number;
  latencyMs: number;
  recallScore: number;
  utilizationPct: number;
}

export function simulateMemory(
  turns: number,
  windowLimit: number,
  kvCacheOn: boolean,
  strategy: MemoryStrategy
): MemoryMetrics {
  const tokensPerTurn = 320;
  const systemTokens = 400;
  const rawHistory = turns * tokensPerTurn;
  const totalGeneratedTokens = systemTokens + rawHistory;

  let memoryTokens = 0;
  let recentTokens = rawHistory;
  let evictedTokens = 0;

  if (strategy === 'full') {
    const maxHistory = Math.max(0, windowLimit - systemTokens);
    recentTokens = Math.min(rawHistory, maxHistory);
    evictedTokens = Math.max(0, rawHistory - maxHistory);
  } else if (strategy === 'sliding') {
    const keptRecent = Math.min(rawHistory, 6 * tokensPerTurn);
    const olderTokens = Math.max(0, rawHistory - keptRecent);
    memoryTokens = olderTokens > 0 ? Math.min(600, Math.ceil(olderTokens * 0.15)) : 0;
    recentTokens = keptRecent;
    evictedTokens = Math.max(0, olderTokens - memoryTokens * 4);
  } else {
    const topKChunks = turns > 2 ? 3 * 220 : 0;
    memoryTokens = topKChunks;
    recentTokens = Math.min(rawHistory, 4 * tokensPerTurn);
    evictedTokens = 0;
  }

  const activeTokens = Math.min(windowLimit, systemTokens + memoryTokens + recentTokens);
  const utilizationPct = Math.min(100, Math.round((activeTokens / windowLimit) * 100));
  // Approx 0.5 MB per token for a mid-sized 7B-13B FP16 model KV cache
  const kvVramMb = kvCacheOn ? Math.round(activeTokens * 0.52) : 45;
  const latencyMs = kvCacheOn
    ? Math.round(14 + activeTokens * 0.004)
    : Math.round(22 + (activeTokens * activeTokens) / 140000);

  let recallScore = 96;
  if (strategy === 'full') {
    const bloatPenalty = Math.min(28, Math.floor(activeTokens / 900));
    const dropPenalty = evictedTokens > 0 ? 35 : 0;
    recallScore = Math.max(25, 97 - bloatPenalty - dropPenalty);
  } else if (strategy === 'sliding') {
    recallScore = turns > 14 ? 81 : 90;
  } else {
    recallScore = 94;
  }

  return {
    totalGeneratedTokens, activeTokens, evictedTokens, systemTokens,
    memoryTokens, recentTokens, kvVramMb, latencyMs, recallScore, utilizationPct,
  };
}
