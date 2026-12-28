import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const AutomatedRedTeamingChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part VI: Production Eval, Red-Teaming and Governance • Chapter 18
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Automated Adversarial Red-Teaming & Attack Mutators</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Static test suites quickly saturate while attackers evolve. <strong>Automated Red-Teaming</strong> pairs{' '}
      <strong>encoding mutators</strong> with an <strong>evolutionary Attacker LLM</strong> to measure{' '}
      <strong>Attack Success Rate (ASR)</strong> and continuously export newly discovered bypasses into your CI/CD golden dataset.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
