import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const MultiAgentIsolationChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part V: Agentic Attack Surfaces and Runtime Guardrails • Chapter 16
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Multi-Agent Isolation and Sanitization Pipeline</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      To break the <strong>Lethal Trifecta</strong> of private data, untrusted web inputs, and write tools, production{' '}
      systems separate a <strong>Quarantined Researcher</strong> from a <strong>Privileged Executor</strong> using a{' '}
      deterministic <strong>JSON Schema Airlock</strong> and <strong>Data Taint Tracking</strong>.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
