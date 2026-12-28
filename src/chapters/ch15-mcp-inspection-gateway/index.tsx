import React from 'react';
import { ConceptCardsWidget } from './ConceptCardsWidget';
import { SimulatorWidget } from './SimulatorWidget';
import { DecisionMatrixWidget } from './DecisionMatrixWidget';

export const McpInspectionGatewayChapter: React.FC = () => (
  <div style={{ maxWidth: 980, lineHeight: 1.6 }}>
    <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
      Part V: Agentic Attack Surfaces and Runtime Guardrails • Chapter 15
    </span>
    <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>MCP Gateway and Inspection Proxy</h1>
    <p style={{ color: '#cbd5e1', marginTop: 0, marginBottom: 20 }}>
      Connecting agents to unverified <strong>Model Context Protocol (MCP)</strong> servers exposes your stack to{' '}
      <strong>tool-poisoning rug pulls</strong>, <strong>SSRF arguments</strong>, and <strong>cross-server shadowing</strong>.{' '}
      An <strong>MCP Inspection Gateway</strong> enforces manifest hash pinning, argument firewalls, and response scrubbing on every JSON-RPC call.
    </p>
    <ConceptCardsWidget />
    <SimulatorWidget />
    <DecisionMatrixWidget />
  </div>
);
