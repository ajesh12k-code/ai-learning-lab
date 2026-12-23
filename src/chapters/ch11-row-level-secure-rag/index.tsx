import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const RowLevelSecureRagChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part IV: Perimeter, Data and Supply Chain Security • Chapter 11
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Row-Level Secure RAG Engine</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Prompt instructions cannot protect confidential company knowledge. A <strong>Row-Level Secure RAG Engine</strong>{' '}
      enforces verified <strong>JWT role and tenant filters</strong> directly inside the vector index before similarity{' '}
      search runs, preventing unauthorized data from ever entering the LLM context window.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
