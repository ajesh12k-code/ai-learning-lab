import React, { useEffect, useRef, useState } from 'react';
import { CHAPTERS } from './core/ChapterRegistry';
import { Sidebar } from './components/Sidebar';
import { ChapterPager } from './components/ChapterPager';
import { OverviewChapter } from './chapters/ch00-overview';

const STORAGE_KEY = 'ai_lab_visited_v1';

export const App: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('overview');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [visitedIds, setVisitedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const mainRef = useRef<HTMLElement>(null);

  const handleSelect = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    if (id !== 'overview') {
      setVisitedIds((prev) => {
        if (prev.includes(id)) return prev;
        const updated = [...prev, id];
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore storage errors
        }
        return updated;
      });
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeId]);

  const current = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];
  const ActiveComponent = current.component;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="lab-shell">
        <header className="mobile-header">
          <span style={{ fontWeight: 800, color: '#38bdf8', fontSize: 15 }}>AI & Security Lab</span>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            style={{
              background: '#1e293b',
              color: '#f8fafc',
              border: '1px solid #334155',
              borderRadius: 6,
              padding: '6px 12px',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? 'Close Menu' : 'Chapters ▾'}
          </button>
        </header>

        <Sidebar
          activeId={activeId}
          visitedIds={visitedIds}
          mobileOpen={mobileOpen}
          onSelect={handleSelect}
        />

        <main id="main-content" ref={mainRef} tabIndex={-1} className="lab-main">
          {current.id === 'overview' ? (
            <OverviewChapter onSelectChapter={handleSelect} />
          ) : (
            <ActiveComponent />
          )}
          <ChapterPager activeId={activeId} onSelect={handleSelect} />
        </main>
      </div>
    </>
  );
};

export default App;
