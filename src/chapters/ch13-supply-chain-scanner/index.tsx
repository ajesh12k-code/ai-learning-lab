import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const SupplyChainScannerChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part IV: Perimeter, Data and Supply Chain Security • Chapter 13
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>AI Supply Chain and Model Weight Scanner</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Open-source model weights are executable supply chain artifacts. Before loading external checkpoints into GPU{' '}
      memory, a CI/CD <strong>Weight Scanner Gate</strong> enforces <strong>safetensors</strong> formatting, verifies{' '}
      <strong>SHA-256 digests</strong>, and detects <strong>backdoor signatures</strong>.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
