export const LLM_CONCEPTS = [
  {
    tag: 'Step 1: Input',
    title: 'Tokenization (Words to IDs)',
    rule: '"overflowed" -> ["overflow", "ed"] -> [14744, 8913]',
    analogy: 'LLMs never see letters—they chop text into common word chunks ("tokens") like LEGO bricks and look up each brick ID in a ~50,000-item dictionary.',
    tradeoff: 'Long or rare words split into multiple tokens, costing extra compute and occasionally breaking spelling or math tasks.',
  },
  {
    tag: 'Step 2: Meaning',
    title: 'Embeddings (Meaning as Coordinates)',
    rule: 'Token ID -> Vector [0.12, -0.84, ..., 0.45]',
    analogy: 'Each token ID maps to a GPS coordinate in high-dimensional space where similar ideas ("loan", "mortgage", "bank") sit in the same neighborhood.',
    tradeoff: 'Captures semantic similarity automatically, but static embeddings cannot tell a river bank from a money bank on their own.',
  },
  {
    tag: 'Step 3: Context',
    title: 'Self-Attention (Context Spotlight)',
    rule: 'Attention(Q, K, V) = softmax(Q · Kᵀ / √d) · V',
    analogy: 'Like a highlighter connecting related words across a sentence: "river" shines a spotlight onto "bank" so the model knows water is involved, not money.',
    tradeoff: 'Solves long-range context brilliantly, but comparing every token to every other token grows quadratically (O(n²)) as prompts get huge.',
  },
  {
    tag: 'Step 4: Output',
    title: 'Temperature and Top-K Sampling',
    rule: 'P(token_i) = exp(logit_i / T) / Σ exp(logit_j / T)',
    analogy: 'Temperature acts like a creativity dial: low T always picks the safest top word; high T flattens the odds so surprising words get picked. Top-K chops off absurd tail words.',
    tradeoff: 'High temperature sparks brainstorming, while low temperature prevents factual hallucinations and broken JSON.',
  },
];

export const DECODING_DECISION_ROWS = [
  { setting: 'Low Temp (0.0 - 0.2) + Low Top-K', behavior: 'Deterministic, repeatable', use: 'Code generation, SQL/JSON extraction, agent tool calls', avoid: 'Creative writing or brainstorming diverse ideas' },
  { setting: 'Balanced Temp (0.6 - 0.8) + Top-K 40', behavior: 'Natural, coherent variety', use: 'Customer support chat, summarization, tutoring', avoid: 'Strict schema parsing or math verification' },
  { setting: 'High Temp (1.2 - 1.8) + High Top-K', behavior: 'Wild, unexpected phrasing', use: 'Creative ideation, red-team adversarial prompt fuzzing', avoid: 'Enterprise RAG, medical/legal Q&A (hallucination risk)' },
  { setting: 'Constrained Grammar / Logit Masking', behavior: '100% valid syntax', use: 'Production agent harnesses requiring strict JSON outputs', avoid: 'Open-ended conversational prose' },
];
