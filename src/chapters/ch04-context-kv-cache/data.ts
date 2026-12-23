export const MEMORY_CONCEPTS = [
  {
    tag: 'Concept 1: Working Desk',
    title: 'Context Window (Token Budget)',
    rule: 'Total Tokens = System Prompt + History + Docs + Reply',
    analogy: 'Think of the context window as a physical desk: once the desk is full, older pages get pushed onto the floor and are completely forgotten by the model.',
    tradeoff: 'Larger windows hold entire codebases, but cost more money per query and slow down response times.',
  },
  {
    tag: 'Concept 2: Speed Engine',
    title: 'KV Cache (Key-Value Sticky Notes)',
    rule: 'Cache K, V matrices in GPU VRAM -> O(N) instead of O(N²)',
    analogy: 'Instead of re-reading an entire 50-page book from page 1 every time it writes one new word, the GPU saves sticky notes (Keys and Values) of earlier pages in fast memory.',
    tradeoff: 'Cuts generation latency by 5x to 20x, but consumes gigabytes of GPU VRAM as chats grow long.',
  },
  {
    tag: 'Concept 3: Attention Blindspot',
    title: 'Lost-in-the-Middle Effect',
    rule: 'High Recall at Start (Primacy) and End (Recency)',
    analogy: 'Just like humans remembering the first and last items on a grocery list, LLMs pay sharp attention to the system prompt and latest question while missing facts buried in the middle.',
    tradeoff: 'Dumping 50 raw documents into a huge prompt often performs worse than retrieving the 3 best paragraphs.',
  },
  {
    tag: 'Concept 4: Long-Term Storage',
    title: 'Compaction and Vector RAG',
    rule: 'Archive Old Turns -> Retrieve Top-K Relevant Chunks',
    analogy: 'Instead of keeping every paper on your desk forever, you summarize finished meetings and put reference manuals into a searchable filing cabinet (RAG).',
    tradeoff: 'Keeps latency low and recall high, though aggressive summarization can lose fine-grained numbers or edge cases.',
  },
];

export const MEMORY_DECISION_ROWS = [
  { strategy: 'Full Raw Context + KV Cache', vram: 'High (grows linearly)', use: 'Short sessions (under 15 turns) or single-document analysis', avoid: '24/7 multi-day agents or high-concurrency multi-tenant APIs' },
  { strategy: 'Sliding Window + Rolling Summary', vram: 'Low and bounded', use: 'Long conversational assistants and coding harnesses (Ch 08)', avoid: 'Tasks needing exact verbatim recall of early numbers' },
  { strategy: 'Vector RAG (Top-K Retrieval)', vram: 'Very Low (constant)', use: 'Large company knowledge bases, policies, and support bots', avoid: 'Questions requiring holistic reasoning across an entire book' },
  { strategy: 'Prefix / Prompt Caching', vram: 'Shared across users', use: 'Heavy system prompts or shared reference docs reused across calls', avoid: 'Unique one-off prompts with zero shared prefix' },
];
