export const LOOP_CONCEPTS = [
  {
    tag: 'Piece 1: The Engine',
    title: 'The 50-Line While Loop',
    rule: 'while turns < max: msg = llm(history); if no tool: break',
    analogy: 'Like a chef cooking a dish: taste the sauce, pick one action (add salt or simmer), check the result, and repeat until the dish is ready to plate.',
    tradeoff: 'Simple loops adapt dynamically to surprises, whereas rigid scripts break the moment an unexpected file or error appears.',
  },
  {
    tag: 'Piece 2: Hands and Eyes',
    title: 'Tool Schemas and JSON Calling',
    rule: 'LLM writes {"tool": "read_file", "args": {...}} -> Harness executes',
    analogy: 'An LLM cannot touch your hard drive directly—it writes a structured order slip, and your harness code safely runs the function and hands back the receipt.',
    tradeoff: 'Well-typed JSON schemas keep tool calls reliable, while handing an agent 40+ overlapping tools causes confusion.',
  },
  {
    tag: 'Piece 3: Self-Correction',
    title: 'Observations and Error Feedback',
    rule: 'Append Tool Output (stdout or stderr) to Message History',
    analogy: 'When a programmer runs code and sees a FileNotFound error, they do not crash—they read the error message, list the directory, and try the right path.',
    tradeoff: 'Feeding errors back unlocks autonomous debugging, unless the agent stubbornly repeats the exact same broken command.',
  },
  {
    tag: 'Piece 4: The Brakes',
    title: 'Max Turns and Doom-Loop Breakers',
    rule: 'Abort if turns >= max_turns OR identical call repeats N times',
    analogy: 'Like a circuit breaker in your home: if an agent gets stuck retrying a dead server, the harness cuts power before burning thousands of tokens.',
    tradeoff: 'Tight turn limits protect your wallet, while setting max_turns too low cuts off healthy agents mid-task.',
  },
];

export const HARNESS_DECISION_ROWS = [
  { pattern: 'Single LLM Call (No Loop)', latency: 'Sub-second', use: 'Classification, translation, summarizing text already in prompt', avoid: 'Tasks needing live database lookups, math verification, or file edits' },
  { pattern: 'Fixed Workflow Chain (DAG)', latency: 'Predictable', use: 'Step-by-step pipelines where the exact sequence never varies', avoid: 'Debugging or research where step 3 depends on what step 2 discovers' },
  { pattern: 'Bare Agent Loop (while + Tools)', latency: '2 to 15 turns', use: 'Coding agents (SWE-agent, Claude Code), CLI triage, dynamic Q&A', avoid: 'Simple single-step CRUD calls where a loop adds needless cost' },
  { pattern: 'Subagent Delegation (Ch 08)', latency: 'Parallel / High', use: 'Massive codebases where one context window would overflow', avoid: 'Small tasks solvable in under 6 tool calls' },
];
