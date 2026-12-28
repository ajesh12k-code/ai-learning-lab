import React from 'react';
import { CHAPTERS } from '../../core/ChapterRegistry';
import { ProgressMap, QuizQuestion } from './types';
import { computeReadinessStats } from './quizEngine';

interface ScorecardProps {
  allQuestions: QuizQuestion[];
  progress: ProgressMap;
  missedCount: number;
  onJumpToChapterQuiz: (chapterNum: string) => void;
  onResetProgress: () => void;
}

export const ScorecardWidget: React.FC<ScorecardProps> = ({
  allQuestions,
  progress,
  missedCount,
  onJumpToChapterQuiz,
  onResetProgress,
}) => {
  const stats = computeReadinessStats(allQuestions, progress);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };

  return (
    <section style={{ marginBottom: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Hiring Readiness Tier</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#4ade80', marginTop: 4 }}>{stats.tierLabel}</div>
        </div>
        <div style={card}>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Cumulative Accuracy</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#38bdf8', marginTop: 4 }}>
            {stats.overallPct}% ({stats.totalCorrect}/{stats.totalAnswered})
          </div>
        </div>
        <div style={card}>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Spaced-Repetition Missed Queue</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: missedCount > 0 ? '#facc15' : '#4ade80' }}>
              {missedCount} Qs to Review
            </span>
            {stats.totalAnswered > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                style={{ background: '#0f172a', border: '1px solid #475569', color: '#94a3b8', borderRadius: 6, padding: '4px 8px', fontSize: 11, cursor: 'pointer' }}
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      <div style={card}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc', marginBottom: 10 }}>
          Mastery Breakdown Across Curriculum Parts ({allQuestions.length} Active Questions)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
          {stats.partStats.map((ps) => (
            <div key={ps.part} style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{ps.part}</span>
                <span style={{ color: '#38bdf8', fontWeight: 700 }}>
                  {ps.attempted > 0 ? `${ps.accuracyPct}%` : 'Unattempted'}
                </span>
              </div>
              <div style={{ height: 6, background: '#1e293b', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: `${ps.accuracyPct}%`, height: '100%', background: ps.accuracyPct >= 75 ? '#22c55e' : '#38bdf8' }} />
              </div>
            </div>
          ))}
        </div>

        {stats.weakestChapters.length > 0 && (
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid #334155', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, color: '#facc15', fontWeight: 700 }}>Focus Areas:</span>
            {stats.weakestChapters.map((wc) => {
              const ch = CHAPTERS.find((c) => c.number === wc.chapterNum);
              return (
                <button
                  key={wc.chapterNum}
                  type="button"
                  onClick={() => onJumpToChapterQuiz(wc.chapterNum)}
                  style={{ background: '#0f172a', border: '1px solid #facc15', color: '#fde047', borderRadius: 6, padding: '4px 9px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}
                >
                  Ch {wc.chapterNum} ({ch?.title ?? 'Drill'}) — {wc.accuracyPct}%
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
