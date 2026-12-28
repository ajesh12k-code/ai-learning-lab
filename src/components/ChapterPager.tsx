import React from 'react';
import { CHAPTERS } from '../core/ChapterRegistry';

interface ChapterPagerProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export const ChapterPager: React.FC<ChapterPagerProps> = ({ activeId, onSelect }) => {
  const idx = CHAPTERS.findIndex((c) => c.id === activeId);
  if (idx <= 0) return null;

  const prev = CHAPTERS[idx - 1];
  const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
  const partChanged = next && next.part !== CHAPTERS[idx].part;

  const btnStyle: React.CSSProperties = {
    background: '#1e293b',
    border: '1px solid #334155',
    borderRadius: 10,
    padding: '12px 16px',
    color: '#f8fafc',
    cursor: 'pointer',
    textAlign: 'left',
    minWidth: 210,
  };

  return (
    <nav
      aria-label="Chapter progression"
      style={{
        maxWidth: 980,
        marginTop: 32,
        paddingTop: 20,
        borderTop: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        flexWrap: 'wrap',
      }}
    >
      <button type="button" onClick={() => onSelect(prev.id)} style={btnStyle}>
        <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700 }}>
          ← {prev.id === 'overview' ? 'Back to Home' : `Previous • Ch ${prev.number}`}
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>
          {prev.id === 'overview' ? 'Overview & Curriculum' : prev.title}
        </div>
      </button>

      {next && (
        <button
          type="button"
          onClick={() => onSelect(next.id)}
          style={{ ...btnStyle, borderColor: '#0284c7', background: '#0f2942', textAlign: 'right', marginLeft: 'auto' }}
        >
          <div style={{ fontSize: 11, color: '#38bdf8', fontWeight: 700 }}>
            {partChanged ? `Advance to ${next.part} • Ch ${next.number} →` : `Next • Ch ${next.number} →`}
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{next.title}</div>
        </button>
      )}
    </nav>
  );
};
