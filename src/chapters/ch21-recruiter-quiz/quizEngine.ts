import { Difficulty, ProgressMap, QuizQuestion, RoleTrack } from './types';

export function filterDrillQuestions(
  all: QuizQuestion[],
  partFilter: string,
  chapterFilter: string,
  diffFilter: Difficulty | 'ALL'
): QuizQuestion[] {
  return all.filter((q) => {
    if (partFilter !== 'ALL' && q.part !== partFilter) return false;
    if (chapterFilter !== 'ALL' && q.chapterNum !== chapterFilter) return false;
    if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
    return true;
  });
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildMockInterview(all: QuizQuestion[], track: RoleTrack, count = 25): QuizQuestion[] {
  const priorityParts: Record<RoleTrack, string[]> = {
    fullstack_ai: ['Part I: Foundations', 'Part III: Harnesses', 'Part IV: Security', 'Part V: Guardrails', 'Part VI: Eval & Governance'],
    ai_security: ['Part IV: Security', 'Part V: Guardrails', 'Part VI: Eval & Governance'],
    robotics_systems: ['Part I: Foundations', 'Part II: Robotics', 'Part III: Harnesses'],
  };

  const preferred = shuffle(all.filter((q) => priorityParts[track].includes(q.part)));
  const secondary = shuffle(all.filter((q) => !priorityParts[track].includes(q.part)));
  const primaryQuota = Math.min(preferred.length, Math.ceil(count * 0.75));
  return shuffle([...preferred.slice(0, primaryQuota), ...secondary.slice(0, count - primaryQuota)]).slice(0, count);
}

export function getMissedQueue(all: QuizQuestion[], progress: ProgressMap): QuizQuestion[] {
  return all.filter((q) => progress[q.id]?.needsReview);
}

export interface PartStat {
  part: string;
  attempted: number;
  correct: number;
  accuracyPct: number;
}

export function computeReadinessStats(all: QuizQuestion[], progress: ProgressMap): {
  totalAnswered: number;
  totalCorrect: number;
  overallPct: number;
  tierLabel: string;
  partStats: PartStat[];
  weakestChapters: { chapterNum: string; accuracyPct: number; attempted: number }[];
} {
  const parts = Array.from(new Set(all.map((q) => q.part)));
  let totalAnswered = 0;
  let totalCorrect = 0;

  const partStats: PartStat[] = parts.map((part) => {
    const qs = all.filter((q) => q.part === part);
    let attempted = 0;
    let correct = 0;
    for (const q of qs) {
      const p = progress[q.id];
      if (p && p.attempts > 0) {
        attempted += p.attempts;
        correct += p.correct;
      }
    }
    totalAnswered += attempted;
    totalCorrect += correct;
    return {
      part,
      attempted,
      correct,
      accuracyPct: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    };
  });

  const chapterNums = Array.from(new Set(all.map((q) => q.chapterNum)));
  const chapterStats = chapterNums
    .map((chapterNum) => {
      const qs = all.filter((q) => q.chapterNum === chapterNum);
      let attempted = 0;
      let correct = 0;
      for (const q of qs) {
        const p = progress[q.id];
        if (p && p.attempts > 0) {
          attempted += p.attempts;
          correct += p.correct;
        }
      }
      return {
        chapterNum,
        attempted,
        accuracyPct: attempted > 0 ? Math.round((correct / attempted) * 100) : 100,
      };
    })
    .filter((c) => c.attempted > 0 && c.accuracyPct < 80)
    .sort((a, b) => a.accuracyPct - b.accuracyPct)
    .slice(0, 3);

  const overallPct = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const tierLabel =
    totalAnswered < 10
      ? 'Calibrating (Answer 10+ Qs)'
      : overallPct >= 85
      ? 'Staff / Architect Ready'
      : overallPct >= 70
      ? 'Senior Interview Ready'
      : 'Foundational — Review Weak Labs';

  return { totalAnswered, totalCorrect, overallPct, tierLabel, partStats, weakestChapters: chapterStats };
}
