import React, { useState } from 'react';
import { CHAPTERS } from './core/ChapterRegistry';

export default function App() {
  const [activeId, setActiveId] = useState<string>(CHAPTERS[0].id);
  const current = CHAPTERS.find((c) => c.id === activeId) || CHAPTERS[0];
  const ActiveComponent = current.component;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 290, background: '#0b1120', borderRight: '1px solid #1e293b', padding: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: '#38bdf8', marginBottom: 20 }}>
          AI & Security Lab
        </div>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            onClick={() => setActiveId(ch.id)}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              padding: '10px 12px',
              marginBottom: 8,
              borderRadius: 8,
              border: '1px solid',
              borderColor: ch.id === current.id ? '#38bdf8' : 'transparent',
              background: ch.id === current.id ? '#1e293b' : 'transparent',
              color: '#f8fafc',
              cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: 11, color: '#94a3b8' }}>{ch.part} • Ch {ch.number}</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{ch.title}</div>
          </button>
        ))}
      </aside>
      <main style={{ flex: 1, padding: 36, overflowY: 'auto' }}>
        <ActiveComponent />
      </main>
    </div>
  );
}
