import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const NeuralNetworksChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part I: Foundations • Chapter 02
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Neural Networks and Learning from Data</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      A neural network is a stack of mathematical switches that learns patterns by adjusting <strong>weights</strong> and{' '}
      <strong>biases</strong> whenever it makes a mistake, gradually bending decision boundaries to fit real-world data.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
