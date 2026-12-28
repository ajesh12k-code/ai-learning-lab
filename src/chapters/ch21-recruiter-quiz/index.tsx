import React, { useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from '../../core/ChapterRegistry';
import { ALL_QUIZ_QUESTIONS } from './bank';
import { Difficulty, ProgressMap, QuizMode, RoleTrack } from './types';
import { buildMockInterview, filterDrillQuestions, getMissedQueue } from './quizEngine';
import { QuestionCardWidget } from './QuestionCardWidget';
import { ScorecardWidget } from './ScorecardWidget';

const QUIZ_STORAGE_KEY = 'ai_lab_quiz_progress_v1';

interface RecruiterQuizProps {
  initialChapter?: string;
  onOpenChapter: (chapterId: string) => void;
}

export const RecruiterQuizChapter: React.FC<RecruiterQuizProps> = ({ initialChapter, onOpenChapter }) => {
  const [mode, setMode] = useState<QuizMode>('drill');
  const [partFilter, setPartFilter] = useState<string>('ALL');
  const [chapterFilter, setChapterFilter] = useState<string>(initialChapter || 'ALL');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'ALL'>('ALL');
  const [roleTrack, setRoleTrack] = useState<RoleTrack>('fullstack_ai');

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [mockSubmitted, setMockSubmitted] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(30 * 60);
  const [mockSeed, setMockSeed] = useState<number>(0);

  const [progress, setProgress] = useState<ProgressMap>(() => {
    try {
      const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (initialChapter) {
      setMode('drill');
      setPartFilter('ALL');
      setChapterFilter(initialChapter);
      setCurrentIndex(0);
    }
  }, [initialChapter]);

  const parts = useMemo(() => Array.from(new Set(ALL_QUIZ_QUESTIONS.map((q) => q.part))), []);
  const chaptersForSelect = useMemo(
    () => CHAPTERS.filter((c) => c.id !== 'overview' && (partFilter === 'ALL' || c.part === partFilter)),
    [partFilter]
  );

  const mockSet = useMemo(() => buildMockInterview(ALL_QUIZ_QUESTIONS, roleTrack, 25), [roleTrack, mockSeed]);
  const missedSet = useMemo(() => getMissedQueue(ALL_QUIZ_QUESTIONS, progress), [progress]);
  const drillSet = useMemo(
    () => filterDrillQuestions(ALL_QUIZ_QUESTIONS, partFilter, chapterFilter, diffFilter),
    [partFilter, chapterFilter, diffFilter]
  );

  const activeDeck = mode === 'mock' ? mockSet : mode === 'missed' ? missedSet : drillSet;
  const safeIndex = activeDeck.length > 0 ? Math.min(currentIndex, activeDeck.length - 1) : 0;
  const activeQuestion = activeDeck[safeIndex];

  useEffect(() => {
    if (mode !== 'mock' || mockSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setMockSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, mockSubmitted]);

  const saveProgress = (next: ProgressMap) => {
    setProgress(next);
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const recordAnswer = (qId: string, chosenIdx: number, correctIdx: number) => {
    const isRight = chosenIdx === correctIdx;
    const prev = progress[qId] ?? { attempts: 0, correct: 0, streak: 0, needsReview: false };
    const nextStreak = isRight ? prev.streak + 1 : 0;
    const next: ProgressMap = {
      ...progress,
      [qId]: {
        attempts: prev.attempts + 1,
        correct: prev.correct + (isRight ? 1 : 0),
        streak: nextStreak,
        needsReview: isRight ? prev.needsReview && nextStreak < 2 : true,
      },
    };
    saveProgress(next);
  };

  const handleChoose = (optIdx: number) => {
    if (!activeQuestion) return;
    if (mode === 'drill' && answers[activeQuestion.id] !== undefined) return;
    if (mode === 'mock' && mockSubmitted) return;

    setAnswers((prev) => ({ ...prev, [activeQuestion.id]: optIdx }));
    if (mode !== 'mock') {
      recordAnswer(activeQuestion.id, optIdx, activeQuestion.correctIndex);
    }
  };

  const handleSubmitMock = () => {
    setMockSubmitted(true);
    for (const q of mockSet) {
      if (answers[q.id] !== undefined) {
        recordAnswer(q.id, answers[q.id], q.correctIndex);
      }
    }
  };

  const startFreshMock = (nextTrack: RoleTrack = roleTrack) => {
    setRoleTrack(nextTrack);
    setAnswers({});
    setMockSubmitted(false);
    setSecondsLeft(30 * 60);
    setCurrentIndex(0);
    setMockSeed((s) => s + 1);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const modeBtn = (active: boolean): React.CSSProperties => ({
    padding: '9px 14px',
    borderRadius: 8,
    border: active ? '1px solid #38bdf8' : '1px solid #334155',
    background: active ? '#172554' : '#1e293b',
    color: '#f8fafc',
    fontWeight: 700,
    fontSize: 13,
    cursor: 'pointer',
  });

  const mockScore = mockSet.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
      <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13, fontWeight: 700 }}>
        Technical Interview Simulator • {ALL_QUIZ_QUESTIONS.length} Scenario Questions
      </span>
      <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Recruiter Interview Quiz & Answer Explanations</h1>
      <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 18 }}>
        Practice scenario-based technical screening questions mapped across all 20 chapters—complete with{' '}
        <strong>recruiter hiring signals</strong>, <strong>distractor breakdowns</strong>, and direct links to each interactive lab.
      </p>

      <ScorecardWidget
        allQuestions={ALL_QUIZ_QUESTIONS}
        progress={progress}
        missedCount={missedSet.length}
        onJumpToChapterQuiz={(chNum) => {
          setMode('drill');
          setPartFilter('ALL');
          setChapterFilter(chNum);
          setCurrentIndex(0);
        }}
        onResetProgress={() => {
          saveProgress({});
          setAnswers({});
        }}
      />

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
        <button type="button" onClick={() => { setMode('drill'); setCurrentIndex(0); }} style={modeBtn(mode === 'drill')}>
          1. Topic & Chapter Drill ({drillSet.length} Qs)
        </button>
        <button type="button" onClick={() => { setMode('mock'); startFreshMock(); }} style={modeBtn(mode === 'mock')}>
          2. Timed Recruiter Mock (25 Qs / 30m)
        </button>
        <button type="button" onClick={() => { setMode('missed'); setCurrentIndex(0); }} style={modeBtn(mode === 'missed')}>
          3. Spaced-Repetition Missed Bank ({missedSet.length})
        </button>
      </div>

      {mode === 'drill' && (
        <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 5 }}>Curriculum Part</label>
            <select value={partFilter} onChange={(e) => { setPartFilter(e.target.value); setChapterFilter('ALL'); setCurrentIndex(0); }} style={sel}>
              <option value="ALL">All Parts (I–VI)</option>
              {parts.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 5 }}>Chapter</label>
            <select value={chapterFilter} onChange={(e) => { setChapterFilter(e.target.value); setCurrentIndex(0); }} style={sel}>
              <option value="ALL">All Chapters ({chaptersForSelect.length})</option>
              {chaptersForSelect.map((c) => <option key={c.number} value={c.number}>Ch {c.number}: {c.title}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 5 }}>Interview Seniority</label>
            <select value={diffFilter} onChange={(e) => { setDiffFilter(e.target.value as Difficulty | 'ALL'); setCurrentIndex(0); }} style={sel}>
              <option value="ALL">All Tiers (Junior / Senior / Staff)</option>
              <option value="Junior">Junior / Screening</option>
              <option value="Senior">Mid / Senior Production</option>
              <option value="Staff">Staff / Principal Architect</option>
            </select>
          </div>
        </div>
      )}

      {mode === 'mock' && (
        <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
          <div style={{ minWidth: 230 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 5 }}>Target Role Track</label>
            <select value={roleTrack} onChange={(e) => startFreshMock(e.target.value as RoleTrack)} style={sel}>
              <option value="fullstack_ai">Full-Stack AI & Agent Engineer</option>
              <option value="ai_security">AI Security, Red-Team & Governance</option>
              <option value="robotics_systems">Embodied AI & Robotics Systems</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: secondsLeft < 180 ? '#f87171' : '#38bdf8' }}>
              Time Left: {mins}:{secs}
            </div>
            {!mockSubmitted ? (
              <button type="button" onClick={handleSubmitMock} style={{ background: '#16a34a', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 14px', fontWeight: 700, cursor: 'pointer' }}>
                Submit Mock Interview ({Object.keys(answers).filter((id) => mockSet.some((m) => m.id === id)).length}/25)
              </button>
            ) : (
              <div style={{ fontSize: 15, fontWeight: 700, color: mockScore >= 18 ? '#4ade80' : '#facc15' }}>
                Score: {mockScore}/25 ({Math.round((mockScore / 25) * 100)}%)
              </div>
            )}
          </div>
        </div>
      )}

      {activeQuestion ? (
        <>
          <QuestionCardWidget
            question={activeQuestion}
            index={safeIndex}
            total={activeDeck.length}
            selectedOption={answers[activeQuestion.id] ?? null}
            revealExplanation={mode === 'mock' ? mockSubmitted : answers[activeQuestion.id] !== undefined}
            onChoose={handleChoose}
            onOpenChapter={onOpenChapter}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              style={{ padding: '9px 16px', borderRadius: 8, border: '1px solid #334155', background: '#1e293b', color: safeIndex === 0 ? '#64748b' : '#f8fafc', fontWeight: 700, cursor: safeIndex === 0 ? 'default' : 'pointer' }}
            >
              {'<-'} Previous Question
            </button>

            <span style={{ fontSize: 12, color: '#94a3b8' }}>
              Question {safeIndex + 1} of {activeDeck.length}
            </span>

            <button
              type="button"
              disabled={safeIndex >= activeDeck.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(activeDeck.length - 1, i + 1))}
              style={{ padding: '9px 16px', borderRadius: 8, border: '1px solid #0284c7', background: '#0f2942', color: safeIndex >= activeDeck.length - 1 ? '#64748b' : '#38bdf8', fontWeight: 700, cursor: safeIndex >= activeDeck.length - 1 ? 'default' : 'pointer' }}
            >
              Next Question {'->'}
            </button>
          </div>
        </>
      ) : (
        <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 20, color: '#cbd5e1' }}>
          {mode === 'missed'
            ? 'Your Spaced-Repetition Missed Queue is empty! Missed questions in Drill or Mock mode automatically appear here until you answer them right twice.'
            : 'No questions match the selected filters yet—switch to All Parts or Part I / Part II.'}
        </div>
      )}
    </div>
  );
};
