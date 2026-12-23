import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const HowLlmsWorkChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part I: Foundations • Chapter 03
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>How Large Language Models Actually Work</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      An LLM reads text by slicing it into numbered <strong>tokens</strong>, spotlighting context via{' '}
      <strong>Self-Attention</strong>, and rolling weighted dice controlled by <strong>Temperature</strong> and{' '}
      <strong>Top-K</strong> to predict the next token.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
