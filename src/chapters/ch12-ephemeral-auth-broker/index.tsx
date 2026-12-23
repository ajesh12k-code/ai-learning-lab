import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const EphemeralAuthBrokerChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part IV: Perimeter, Data and Supply Chain Security • Chapter 12
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Ephemeral Agent Auth Broker</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Autonomous agents should never hold permanent, broad-access API keys. An{' '}
      <strong>Ephemeral OAuth2 Auth Broker</strong> issues short-lived (5-minute),{' '}
      <strong>strictly scoped JWTs</strong> per task so a hijacked agent cannot pivot laterally across enterprise infrastructure.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
