import React, { useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from '../core/ChapterRegistry';
import { ChapterModule } from '../core/types';
import { ALL_QUIZ_QUESTIONS } from '../chapters/ch21-recruiter-quiz/bank';

interface SidebarProps {
  activeId: string;
  visitedIds: string[];
  mobileOpen: boolean;
  onSelect: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, visitedIds, mobileOpen, onSelect }) => {
  const overview = CHAPTERS.find((c) => c.id === 'overview');
  const partGroups = useMemo(() => {
    const map = new Map<string, ChapterModule[]>();
    for (const ch of CHAPTERS) {
      if (ch.id === 'overview') continue;
      const list = map.get(ch.part) ?? [];
      list.push(ch);
      map.set(ch.part, list);
    }
    return Array.from(map.entries()).map(([part, chapters]) => ({ part, chapters }));
  }, []);

  const [expandedParts, setExpandedParts] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const activeChapter = CHAPTERS.find((c) => c.id === activeId);
    if (!activeChapter || activeChapter.id === 'overview') {
      setExpandedParts({});
    } else {
      setExpandedParts({ [activeChapter.part]: true });
    }
  }, [activeId]);

  const togglePart = (part: string) => {
    setExpandedParts((prev) => ({ ...prev, [part]: !prev[part] }));
  };

  return (
    <aside aria-label="Course navigation" className={`lab-sidebar ${mobileOpen ? 'is-open' : ''}`}>
      <div style={{ padding: '0 6px 14px', borderBottom: '1px solid #1e293b', marginBottom: 14 }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#38bdf8', letterSpacing: '0.01em' }}>
          AI & Security Lab
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
          {visitedIds.length} of {CHAPTERS.length - 1} chapters explored
        </div>
      </div>

      <nav aria-label="Curriculum parts and chapters">
        {overview && (
          <button
            type="button"
            onClick={() => onSelect(overview.id)}
            aria-current={activeId === overview.id ? 'page' : undefined}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '10px 12px',
              marginBottom: 8,
              borderRadius: 9,
              border: activeId === overview.id ? '1px solid #38bdf8' : '1px solid #334155',
              background: activeId === overview.id ? '#172554' : '#1e293b',
              color: '#f8fafc',
              cursor: 'pointer',
              display: 'block',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase' }}>
              Home • Start Here
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>Overview & Curriculum</div>
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelect('recruiter-quiz')}
          aria-current={activeId === 'recruiter-quiz' ? 'page' : undefined}
          style={{
            width: '100%',
            textAlign: 'left',
            padding: '10px 12px',
            marginBottom: 14,
            borderRadius: 9,
            border: activeId === 'recruiter-quiz' ? '1px solid #4ade80' : '1px solid #166534',
            background: activeId === 'recruiter-quiz' ? '#14532d' : 'rgba(20, 83, 45, 0.35)',
            color: '#f8fafc',
            cursor: 'pointer',
            display: 'block',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#4ade80', textTransform: 'uppercase' }}>
            Interview Prep • {ALL_QUIZ_QUESTIONS.length} Qs
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>Recruiter Quiz & Mock Lab</div>
        </button>

        <div style={{ display: 'grid', gap: 8 }}>
          {partGroups.map(({ part, chapters }, idx) => {
            const isExpanded = !!expandedParts[part];
            const hasActive = chapters.some((c) => c.id === activeId);
            const doneCount = chapters.filter((c) => visitedIds.includes(c.id)).length;
            const firstNum = chapters[0]?.number;
            const lastNum = chapters[chapters.length - 1]?.number;
            const panelId = `part-panel-${idx}`;

            return (
              <div
                key={part}
                style={{
                  borderRadius: 9,
                  border: hasActive ? '1px solid #0284c7' : '1px solid #1e293b',
                  background: hasActive ? 'rgba(15, 23, 42, 0.95)' : 'rgba(30, 41, 59, 0.45)',
                  overflow: 'hidden',
                }}
              >
                <button
                  type="button"
                  onClick={() => togglePart(part)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '10px 12px',
                    background: 'transparent',
                    border: 'none',
                    color: hasActive ? '#f8fafc' : '#e2e8f0',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{part}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>
                      Ch {firstNum}–{lastNum} • {doneCount}/{chapters.length} read
                    </div>
                  </div>
                  <span aria-hidden="true" style={{ fontSize: 13, color: '#38bdf8', fontWeight: 700 }}>
                    {isExpanded ? '▾' : '▸'}
                  </span>
                </button>

                {isExpanded && (
                  <div id={panelId} style={{ padding: '4px 8px 10px', display: 'grid', gap: 5, borderTop: '1px solid #1e293b' }}>
                    {chapters.map((ch) => {
                      const isCurrent = ch.id === activeId;
                      const isVisited = visitedIds.includes(ch.id);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => onSelect(ch.id)}
                          aria-current={isCurrent ? 'page' : undefined}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '8px 10px',
                            borderRadius: 7,
                            border: isCurrent ? '1px solid #38bdf8' : '1px solid transparent',
                            background: isCurrent ? '#1e3a8a' : 'transparent',
                            color: isCurrent ? '#ffffff' : '#cbd5e1',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            gap: 8,
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 11, fontWeight: 700, color: isCurrent ? '#7dd3fc' : '#38bdf8' }}>
                              Chapter {ch.number}
                            </div>
                            <div style={{ fontSize: 13, fontWeight: isCurrent ? 700 : 500, lineHeight: 1.35 }}>
                              {ch.title}
                            </div>
                          </div>
                          {isVisited && (
                            <span aria-label="Completed" style={{ fontSize: 12, color: '#4ade80', fontWeight: 700, marginTop: 2 }}>
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};
