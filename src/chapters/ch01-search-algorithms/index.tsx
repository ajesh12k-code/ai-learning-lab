import React, { useState } from 'react';
import { AlgoType } from './searchEngine';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const SearchAlgorithmsChapter: React.FC = () => {
  const [algo, setAlgo] = useState<AlgoType>('astar');
  return (
    <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
      <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
        Part I: Foundations • Chapter 01
      </span>
      <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Search Algorithms and Decision Planning</h1>
      <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
        Before neural networks or LLMs existed, AI solved problems by searching a map of possible states from{' '}
        <strong>Start</strong> to <strong>Goal</strong>. Every search algorithm answers one core question:{' '}
        <em>"Out of all the places I could check next, which one do I pick?"</em>
      </p>
      <ConceptCardsWidget selectedAlgo={algo} onSelect={setAlgo} />
      <SimulatorWidget algo={algo} onAlgoChange={setAlgo} />
      <DecisionMatrixWidget />
    </div>
  );
};
