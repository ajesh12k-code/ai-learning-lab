import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const RlSimToRealChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part II: Embodied AI and Robotics • Chapter 06
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Robotics Learning: Reinforcement Learning and Sim-to-Real</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      When environments are too unpredictable for hand-coded rules, robots learn through <strong>Reinforcement Learning</strong>—balancing{' '}
      <strong>reward shaping</strong>, <strong>domain randomization</strong>, and deterministic <strong>safety shields</strong> to cross the Sim-to-Real gap.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
