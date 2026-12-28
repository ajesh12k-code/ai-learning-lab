export const ISOLATION_CONCEPTS = [
  {
    tag: 'The Vulnerability',
    title: 'The Lethal Trifecta in Single Agents',
    rule: 'Private Data + Untrusted Input + External Action = Compromise',
    analogy: 'Giving one clerk the master safe key, letting them read unvetted mail from strangers, and allowing them to wire money—any clever letter can trick them into emptying the safe.',
    tradeoff: 'A single agent loop is simple to code, but cannot safely mix untrusted internet content with sensitive write permissions.',
  },
  {
    tag: 'Control 1: Split Roles',
    title: 'Quarantined Researcher vs. Privileged Executor',
    rule: 'Researcher (Web Read, 0 Secrets) | Executor (Write Tools, 0 Raw Web)',
    analogy: 'Like a courtroom where an investigator reads messy outside tips in a secure room and hands only verified evidence forms through a slot to the judge—the judge never chats directly with strangers.',
    tradeoff: 'Eliminates single-agent hijack blast radius, requiring two coordinated model calls instead of one.',
  },
  {
    tag: 'Control 2: The Airlock',
    title: 'Deterministic Schema Sanitization',
    rule: 'Parse Untrusted Output -> Strict Typed JSON (Numbers, Enums, IDs)',
    analogy: 'Instead of letting the researcher pass a free-form essay to the executor (which could carry a prompt-injection "worm"), a strict parser allows only a 4-digit order ID and a dollar amount through.',
    tradeoff: 'Prevents agent-to-agent prompt propagation with 100% deterministic certainty, though free-form creative summaries cannot cross the airlock.',
  },
  {
    tag: 'Control 3: Provenance',
    title: 'Data Taint Tracking and Ephemeral Workers',
    rule: 'Tag Values as UNTRUSTED_WEB + Destroy Worker Container Post-Task',
    analogy: 'Stamp every fact from the internet in bright red ink so the executor refuses to use red-ink text as a bank account or email address—then shred the researcher notepad when done.',
    tradeoff: 'Stops subtle data-driven exploits and cross-session memory poisoning at minimal compute overhead.',
  },
];

export const ISOLATION_DECISION_ROWS = [
  { topology: 'Single Monolithic Agent', security: 'Low (Lethal Trifecta)', use: 'Trusted internal-only workflows where inputs and tools share one trust tier', avoid: 'Agents browsing the open web, reading external emails, or parsing user uploads' },
  { topology: 'Dual Agents + Free-Text Handoff', security: 'Medium (Wormable via text)', use: 'Brainstorming or drafting pipelines with zero privileged write/send tools', avoid: 'Autonomous execution pipelines where Researcher text influences Executor actions' },
  { topology: 'Quarantined Researcher + JSON Schema Airlock', security: 'High (Deterministic boundary)', use: 'Production enterprise agents ingesting untrusted web/email data before DB/API writes', avoid: 'Purely creative writing tasks that cannot be expressed as typed JSON fields' },
  { topology: 'Airlock + Taint Tracking + Ephemeral MicroVMs', security: 'Maximum (Zero-Trust)', use: 'High-stakes finance, healthcare, and autonomous code-deployment pipelines', avoid: 'Low-risk personal scripts where container spin-up latency is unnecessary' },
];
