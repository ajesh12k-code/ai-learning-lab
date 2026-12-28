import React from 'react';
import { CHAPTERS } from '../../core/ChapterRegistry';
import { QuizQuestion } from './types';

interface QuestionCardProps {
  question: QuizQuestion;
  index: number;
  total: number;
  selectedOption: number | null;
  revealExplanation: boolean;
  onChoose: (optIdx: number) => void;
  onOpenChapter: (chapterId: string) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const QuestionCardWidget: React.FC<QuestionCardProps> = ({
  question,
  index,
  total,
  selectedOption,
  revealExplanation,
  onChoose,
  onOpenChapter,
}) => {
  const chMeta = CHAPTERS.find((c) => c.number === question.chapterNum);
  const diffColor =
    question.difficulty === 'Junior' ? '#4ade80' : question.difficulty === 'Senior' ? '#38bdf8' : '#facc15';

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12, padding: 18, marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ background: '#0f172a', color: '#38bdf8', padding: '3px 9px', borderRadius: 6, fontSize: 12, fontWeight: 700 }}>
            Q {index + 1} / {total} • {question.id}
          </span>
          <span style={{ fontSize: 12, color: '#cbd5e1' }}>
            {question.part} • Ch {question.chapterNum}
          </span>
        </div>
        <span style={{ border: `1px solid ${diffColor}`, color: diffColor, padding: '2px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>
          {question.difficulty} Level
        </span>
      </div>

      <p style={{ fontSize: 16, fontWeight: 600, color: '#f8fafc', marginTop: 0, marginBottom: 14, lineHeight: 1.55 }}>
        {question.scenario}
      </p>

      <div style={{ display: 'grid', gap: 9 }}>
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrect = question.correctIndex === idx;
          let border = '#334155';
          let bg = '#0f172a';
          let badge = '';

          if (revealExplanation) {
            if (isCorrect) {
              border = '#22c55e';
              bg = 'rgba(22, 163, 74, 0.18)';
              badge = 'CORRECT';
            } else if (isSelected) {
              border = '#ef4444';
              bg = 'rgba(239, 68, 68, 0.18)';
              badge = 'YOUR PICK';
            }
          } else if (isSelected) {
            border = '#38bdf8';
            bg = '#172554';
            badge = 'SELECTED';
          }

          return (
            <button
              key={LETTERS[idx]}
              type="button"
              onClick={() => onChoose(idx)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '11px 14px',
                borderRadius: 9,
                border: `1px solid ${border}`,
                background: bg,
                color: '#f8fafc',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                fontSize: 14,
              }}
            >
              <span>
                <strong style={{ color: '#38bdf8', marginRight: 8 }}>{LETTERS[idx]}.</strong>
                {opt}
              </span>
              {badge && (
                <span style={{ fontSize: 11, fontWeight: 700, color: isCorrect ? '#4ade80' : isSelected ? '#f87171' : '#38bdf8', flexShrink: 0 }}>
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {revealExplanation && (
        <div style={{ marginTop: 14, background: '#0f172a', border: '1px solid #334155', borderRadius: 10, padding: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', marginBottom: 4 }}>
            What the Recruiter is Testing
          </div>
          <p style={{ fontSize: 13, color: '#e2e8f0', marginTop: 0, marginBottom: 10 }}>{question.recruiterSignal}</p>

          <div style={{ fontSize: 12, fontWeight: 700, color: '#4ade80', textTransform: 'uppercase', marginBottom: 4 }}>
            Why Option {LETTERS[question.correctIndex]} is Right
          </div>
          <p style={{ fontSize: 13, color: '#cbd5e1', marginTop: 0, marginBottom: 10 }}>{question.whyRight}</p>

          <div style={{ fontSize: 12, fontWeight: 700, color: '#facc15', textTransform: 'uppercase', marginBottom: 4 }}>
            Why the Distractors Fail
          </div>
          <p style={{ fontSize: 13, color: '#cbd5e1', marginTop: 0, marginBottom: chMeta ? 12 : 0 }}>{question.whyWrong}</p>

          {chMeta && (
            <button
              type="button"
              onClick={() => onOpenChapter(chMeta.id)}
              style={{
                background: '#1e293b',
                border: '1px solid #0284c7',
                color: '#38bdf8',
                padding: '7px 12px',
                borderRadius: 7,
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Open Interactive Lab: Ch {chMeta.number} — {chMeta.title} {'->'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
