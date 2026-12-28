import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const CicdEvalHarnessChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part VI: Production Eval, Red-Teaming and Governance • Chapter 17
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Continuous CI/CD Evaluation Harness & LLM-as-a-Judge</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Prompt edits and model swaps frequently fix one issue while silently breaking another. A{' '}
      <strong>CI/CD Evaluation Harness</strong> runs every change against a versioned <strong>Golden Dataset</strong>,{' '}
      combining <strong>deterministic code assertions</strong> with a <strong>calibrated rubric LLM-as-a-Judge</strong> to block regressions automatically.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
