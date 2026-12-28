export const EVAL_CONCEPTS = [
  {
    tag: 'Foundation',
    title: 'Versioned Golden Datasets',
    rule: 'Every Production Bug -> Becomes a Permanent Regression Test Case',
    analogy: 'Like a flight simulator exam built from every storm and engine glitch pilots have ever survived—no new autopilot update ships unless it passes all past incidents.',
    tradeoff: 'Requires curating 50 to 500 high-signal examples with ground-truth expectations, turning guesswork ("vibes") into repeatable engineering metrics.',
  },
  {
    tag: 'Grading Layer 1',
    title: 'Deterministic Code Assertions First',
    rule: 'Run JSON Schema, Regex, Tool-Arg & Latency Checks Before Any LLM Judge',
    analogy: 'Before hiring an art critic to grade an essay, run a spellchecker and verify the file actually opens—never waste an LLM call on broken JSON.',
    tradeoff: 'Instant, free, and 100% reproducible for syntax and safety rules, though unable to judge nuanced semantic accuracy alone.',
  },
  {
    tag: 'Grading Layer 2',
    title: 'Calibrating LLM-as-a-Judge Biases',
    rule: '1-5 Anchored Rubric + Position Swapping + Length Normalization',
    analogy: 'An uncalibrated LLM judge behaves like a lenient teacher who gives higher grades to longer essays or whichever answer appears first; explicit scoring rubrics and blind A/B swaps fix that bias.',
    tradeoff: 'Correlates strongly with human expert graders at 1/100th the cost, provided you validate the judge itself against human labels.',
  },
  {
    tag: 'Release Control',
    title: 'Hard CI/CD Regression Gates',
    rule: 'Block PR Merge if Mean Score Drops OR Any Safety Test Regresses',
    analogy: 'A high average score means nothing if one security test leaked customer passwords—critical safety and schema checks act as non-negotiable circuit breakers.',
    tradeoff: 'Adds 30 to 90 seconds to pull-request pipelines while preventing silent quality decay across prompt and model upgrades.',
  },
];

export const EVAL_DECISION_ROWS = [
  { evaluator: 'Deterministic Assertions (Regex / JSON / AST)', speed: '< 5 ms (Free)', use: 'JSON schemas, math exactness, tool-call arguments, secret/PII leak checks', avoid: 'Open-ended summarization quality, tone, or semantic RAG faithfulness' },
  { evaluator: 'Uncalibrated LLM Judge ("Score 1-5")', speed: '500 ms / case', use: 'Quick rough exploration during early solo prototyping only', avoid: 'Production CI/CD gates—suffers from severe verbosity and position bias' },
  { evaluator: 'Calibrated Hybrid (Assertions + Rubric Judge)', speed: '600 ms / case', use: 'Production CI/CD pull-request gates, prompt refactors, and model migrations', avoid: 'Sub-millisecond inline request filtering (use lightweight classifiers there)' },
  { evaluator: 'Human Expert Blind Audit (Golden Calibration)', speed: 'Days (Manual)', use: 'Calibrating your LLM judge monthly and auditing high-risk edge cases', avoid: 'Running manually on every git commit (too slow to scale)' },
];
