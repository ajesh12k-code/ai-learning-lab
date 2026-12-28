import React, { useMemo } from 'react';
import { CHAPTERS } from '../../core/ChapterRegistry';
import { ChapterModule } from '../../core/types';

interface OverviewProps {
  onSelectChapter?: (id: string) => void;
}

export const OverviewChapter: React.FC<OverviewProps> = ({ onSelectChapter }) => {
  const parts = useMemo(() => {
    const map = new Map<string, ChapterModule[]>();
    for (const ch of CHAPTERS) {
      if (ch.id === 'overview') continue;
      const list = map.get(ch.part) ?? [];
      list.push(ch);
      map.set(ch.part, list);
    }
    return Array.from(map.entries()).map(([part, chapters]) => ({ part, chapters }));
  }, []);

  const firstChapter = CHAPTERS.find((c) => c.id !== 'overview');

  return (
    <div style={{ maxWidth: 980, lineHeight: 1.65 }}>
      <span style={{ background: '#1e293b', color: '#38bdf8', padding: '5px 12px', borderRadius: 6, fontSize: 13, fontWeight: 700 }}>
        Interactive Engineering Portfolio • {CHAPTERS.length - 1} Live Chapters
      </span>

      <h1 style={{ fontSize: 32, marginTop: 12, marginBottom: 8, color: '#f8fafc' }}>
        AI, Robotics & Security Engineering Lab
      </h1>

      <p style={{ fontSize: 17, color: '#cbd5e1', marginTop: 0, marginBottom: 22 }}>
        A modular, hands-on visual guide progressing from foundational search algorithms and neural networks to robotics
        learning, autonomous agent harnesses, enterprise AI security, and governance.
      </p>

      {firstChapter && onSelectChapter && (
        <div style={{ marginBottom: 26 }}>
          <button
            type="button"
            onClick={() => onSelectChapter(firstChapter.id)}
            style={{
              background: '#0284c7',
              color: '#ffffff',
              border: 'none',
              borderRadius: 9,
              padding: '12px 20px',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Start Curriculum: Chapter {firstChapter.number} — {firstChapter.title} →
          </button>
        </div>
      )}

      <section style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12, padding: 20, marginBottom: 26 }}>
        <h2 style={{ fontSize: 19, color: '#38bdf8', marginTop: 0, marginBottom: 10 }}>How Each Chapter Works</h2>
        <ul style={{ margin: 0, paddingLeft: 20, color: '#e2e8f0', fontSize: 15 }}>
          <li style={{ marginBottom: 6 }}>
            <strong>Plain-English Intuition:</strong> Real-world analogies before equations or jargon.
          </li>
          <li style={{ marginBottom: 6 }}>
            <strong>Interactive Parameter Lab:</strong> Live visualizers where tweaking sliders reveals system behavior.
          </li>
          <li>
            <strong>Engineering Decision Matrix:</strong> When to use each technique, when to avoid it, and production trade-offs.
          </li>
        </ul>
      </section>

      <section>
        <h2 style={{ fontSize: 20, color: '#f8fafc', marginBottom: 12 }}>
          Curriculum Roadmap (Select Any Part to Expand & Launch)
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(275px, 1fr))', gap: 14 }}>
          {parts.map(({ part, chapters }) => (
            <div
              key={part}
              style={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: 12,
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase' }}>
                  Chapters {chapters[0]?.number}–{chapters[chapters.length - 1]?.number}
                </div>
                <h3 style={{ fontSize: 17, margin: '4px 0 10px', color: '#f8fafc' }}>{part}</h3>
                <ul style={{ margin: '0 0 14px', paddingLeft: 18, color: '#cbd5e1', fontSize: 14 }}>
                  {chapters.map((ch) => (
                    <li key={ch.id} style={{ marginBottom: 4 }}>
                      <strong>Ch {ch.number}:</strong> {ch.title}
                    </li>
                  ))}
                </ul>
              </div>

              {onSelectChapter && chapters[0] && (
                <button
                  type="button"
                  onClick={() => onSelectChapter(chapters[0].id)}
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: 8,
                    border: '1px solid #0284c7',
                    background: '#0f172a',
                    color: '#38bdf8',
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Open {part} →
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
