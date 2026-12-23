import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const ForwardDeployedEngChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part III: Agent Harnesses and FDE • Chapter 09
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Forward Deployed Engineering (FDE)</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      AI models fail in the real world not because of math, but because customer data lives across messy legacy SQL{' '}
      tables, smudged PDFs, and strict security rules. An <strong>FDE</strong> builds the{' '}
      <strong>canonical adapters</strong>, <strong>fallback routers</strong>, and <strong>RBAC wrappers</strong> that turn a fragile demo into production software.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
