import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const VisionKinematicsChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part II: Embodied AI and Robotics • Chapter 05
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Computer Vision and Robot Kinematics</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Connecting AI to physical hardware requires two bridges: <strong>Computer Vision</strong> to locate targets from{' '}
      noisy camera frames, and <strong>Forward / Inverse Kinematics</strong> to translate 3D coordinates into safe motor{' '}
      joint angles.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
