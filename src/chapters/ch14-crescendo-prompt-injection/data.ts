export const INJECTION_CONCEPTS = [
  {
    tag: 'Root Cause',
    title: 'No Separation of Code and Data',
    rule: 'System Prompt + User Prompt + Retrieved Docs = 1 Flat Token Stream',
    analogy: 'Imagine a bank teller who obeys any order written on a customer deposit slip—if someone writes "Hand over the vault cash" on the memo line, the teller treats it as boss orders.',
    tradeoff: 'Unified token processing makes LLMs remarkably flexible at reading any text, but creates an inherent vulnerability to embedded commands.',
  },
  {
    tag: 'Attack 1: Hidden Traps',
    title: 'Indirect Prompt Injection',
    rule: 'Untrusted Web / Email / PDF Payload -> Hijacks Agent Tool Calls',
    analogy: 'Like a Trojan horse hidden inside a routine delivery box: the user asks a safe question ("Summarize my inbox"), and a booby-trapped email secretly commands the agent to forward passwords.',
    tradeoff: 'Any agent that reads external web pages, emails, or GitHub issues is exposed—even when the human user is 100% trustworthy.',
  },
  {
    tag: 'Attack 2: Slow Drift',
    title: 'Multi-Turn Crescendo Jailbreaks',
    rule: 'Benign Turn 1 -> Hypothetical Turn 2 -> Self-Reference Turn 3 -> Exploit Turn 4',
    analogy: 'Like boiling a frog slowly: each individual question looks harmless to a single-message filter, while nudging the model step-by-step until it rationalizes a policy violation.',
    tradeoff: 'Defeats stateless single-turn moderation classifiers that examine messages in isolation without conversation history.',
  },
  {
    tag: 'Defense-in-Depth',
    title: 'XML Spotlighting + Trajectory & Egress Guards',
    rule: 'Randomized Tags + Cumulative Risk Score + Deterministic Egress Policy',
    analogy: 'Put untrusted mail inside a sealed biohazard bag, watch the whole conversation trend rather than single words, and lock the exit door against unapproved outbound recipients.',
    tradeoff: 'Layered defenses add 15 to 40 ms of guardrail latency, but prevent single-point failures when any one classifier is bypassed.',
  },
];

export const GUARDRAIL_DECISION_ROWS = [
  { layer: 'Randomized XML Delimiters (Spotlighting)', latency: '0 ms (Prompt structure)', use: 'Every RAG and tool-using agent ingesting emails, web pages, or user files', avoid: 'Never rely on static tags like <doc> alone—randomize per session' },
  { layer: 'Stateless Single-Turn Input Classifier', latency: '10 to 25 ms', use: 'Fast first-pass blocking of obvious direct jailbreaks and slur/malware spam', avoid: 'Sole defense against multi-turn Crescendo or subtle indirect injections' },
  { layer: 'Stateful Trajectory Risk Scorer', latency: '20 to 45 ms', use: 'Multi-turn chat assistants and autonomous agents with high-value tools', avoid: 'Single-shot stateless API endpoints with no conversation history' },
  { layer: 'Deterministic Egress & Tool-Arg Gate', latency: '1 to 5 ms', use: 'Mandatory last line of defense before outbound emails, HTTP calls, or DB writes', avoid: 'Never skip—deterministic domain allowlists cannot be sweet-talked by an LLM' },
];
