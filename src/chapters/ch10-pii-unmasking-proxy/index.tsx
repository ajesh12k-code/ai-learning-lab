import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const PiiUnmaskingProxyChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part IV: Perimeter, Data and Supply Chain Security • Chapter 10
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Deterministic PII Unmasking Proxy</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      To satisfy strict GDPR and HIPAA compliance without sacrificing frontier LLM reasoning, security engineers place a{' '}
      <strong>deterministic tokenization proxy</strong> in front of the model—swapping sensitive identifiers for{' '}
      <strong>consistent surrogate UUIDs</strong> pre-inference and restoring them locally post-generation.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
