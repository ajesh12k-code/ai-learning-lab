export const COMPACTION_CONCEPTS = [
  {
    tag: 'The Problem',
    title: 'Context Rot and Quadratic Cost',
    rule: 'Every new turn re-sends ALL previous tokens to the LLM',
    analogy: 'Imagine carrying every single receipt, rough draft, and phonebook you touched all week in your backpack—soon you move slowly and forget why you started.',
    tradeoff: 'Keeping raw logs preserves 100% detail briefly, but destroys accuracy and multiplies API costs on long tasks.',
  },
  {
    tag: 'Technique 1: Pruning',
    title: 'Tool-Output Pruning',
    rule: 'Replace bulky 500-line logs with compact status receipts',
    analogy: 'After reading a massive log file to find one error line, throw away the 499 irrelevant lines and keep only the sticky note with the bug.',
    tradeoff: 'Reclaims huge token space immediately with zero LLM summarization cost, though raw line numbers cannot be re-checked without re-reading.',
  },
  {
    tag: 'Technique 2: Checkpointing',
    title: 'Rolling Context Compaction',
    rule: 'At 75% Context -> Summarize State -> Reset Active Window',
    analogy: 'Like pausing a marathon meeting to write a clean 1-page action summary on the whiteboard, erasing the messy scratchpad, and continuing fresh.',
    tradeoff: 'Lets a single agent run for hours without crashing, at the risk of losing subtle edge cases during aggressive compression.',
  },
  {
    tag: 'Technique 3: Delegation',
    title: 'Isolated Subagent Teams',
    rule: 'Lead Orchestrator spawns ephemeral Worker -> Returns 5-line answer',
    analogy: 'A lead architect does not read 50 manuals personally—they send two specialists to investigate in separate rooms and bring back a 1-paragraph verdict.',
    tradeoff: 'Keeps the lead agent razor-sharp and parallelizes research, at the cost of extra coordination logic and strict permission scoping.',
  },
];

export const SCALING_DECISION_ROWS = [
  { pattern: 'Raw Single Loop (No Compaction)', cost: 'Explodes on long tasks', use: 'Quick tasks under 5 tool calls or small single-file edits', avoid: 'Multi-file refactoring, deep log debugging, or long research' },
  { pattern: 'Tool Pruning + Rolling Compaction', cost: 'Moderate and bounded', use: 'Long-horizon coding sessions where one continuous thread is needed', avoid: 'Embarrassingly parallel searches across 20 independent modules' },
  { pattern: 'Orchestrator + Ephemeral Subagents', cost: 'Optimal for large repos', use: 'Codebase exploration, security audits, multi-source synthesis', avoid: 'Simple 2-step Q&A where spawning subagents adds overhead' },
  { pattern: 'Hierarchical Swarm + Sanitization (Ch 16)', cost: 'High governance', use: 'Enterprise workflows mixing untrusted web data with privileged tools', avoid: 'Single-user local scripts with zero external untrusted inputs' },
];
