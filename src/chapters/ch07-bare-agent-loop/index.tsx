import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const BareAgentLoopChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part III: Agent Harnesses and FDE • Chapter 07
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>The Bare Agent Loop and Tool Execution</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      At the core of every autonomous coding or research agent is a minimal <strong>while loop</strong>: send the{' '}
      conversation to the LLM, execute any requested <strong>JSON tool call</strong>, append the{' '}
      <strong>observation</strong>, and repeat until the task finishes or a safety cap triggers.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
