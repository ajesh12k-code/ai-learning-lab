import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const ContextKvCacheChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part I: Foundations • Chapter 04
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Context Windows, Memory and KV Cache</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Because LLMs forget everything between API calls, applications must pack conversation history into a finite{' '}
      <strong>Context Window</strong> while relying on the GPU <strong>KV Cache</strong> and{' '}
      <strong>Vector RAG</strong> to keep responses fast, accurate, and affordable.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
