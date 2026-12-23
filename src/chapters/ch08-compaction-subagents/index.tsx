import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const CompactionSubagentsChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part III: Agent Harnesses and FDE • Chapter 08
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Context Compaction and Subagent Teams</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Long-running agents fail when raw logs clog their memory. By combining <strong>tool-output pruning</strong>,{' '}
      <strong>rolling compaction checkpoints</strong>, and <strong>isolated worker subagents</strong>, production{' '}
      harnesses maintain razor-sharp reasoning across massive tasks.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
