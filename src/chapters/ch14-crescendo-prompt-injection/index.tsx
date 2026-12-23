import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const CrescendoPromptInjectionChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part V: Agentic Attack Surfaces and Runtime Guardrails • Chapter 14
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Multi-Turn Crescendo and Prompt Injection</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Because LLMs process system instructions and untrusted text inside one flat token stream, attackers hijack agents{' '}
      via hidden <strong>indirect prompt injections</strong> or gradual <strong>multi-turn Crescendo drift</strong>.{' '}
      Production systems defend this boundary with <strong>XML spotlighting</strong>, <strong>stateful trajectory scoring</strong>, and <strong>deterministic egress gates</strong>.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
