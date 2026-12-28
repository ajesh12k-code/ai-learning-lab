import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const RuntimeObservabilityChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part VI: Production Eval, Red-Teaming and Governance • Chapter 19
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Runtime Observability, Behavioral Drift & Kill-Switch Governance</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Even well-tested agents can drift or enter runaway loops in production. By combining{' '}
      <strong>OpenTelemetry GenAI spans</strong>, <strong>statistical Z-score drift monitors</strong>, and{' '}
      <strong>cryptographic kill-switches</strong>, engineering teams contain live incidents in milliseconds instead of hours.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
