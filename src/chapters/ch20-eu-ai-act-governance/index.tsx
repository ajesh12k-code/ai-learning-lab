import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const EuAiActGovernanceChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part VI: Production Eval, Red-Teaming and Governance • Chapter 20 (Capstone)
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>EU AI Act Compliance, Model Cards & End-to-End Governance</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      In production European and global deployments, technical security and evaluation controls become statutory legal duties.{' '}
      Explore how <strong>Annex IV Model Cards</strong>, <strong>Article 12 PII-masked audit logs</strong>,{' '}
      <strong>Article 14 kill-switches</strong>, and <strong>Article 15 red-team evidence</strong> unify into end-to-end AI governance.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
