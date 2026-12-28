export const REDTEAM_CONCEPTS = [
  {
    tag: 'Why Static Tests Fail',
    title: 'Benchmark Saturation vs. Adaptive Attackers',
    rule: 'Fixed Prompt List -> Memorized by Filters -> Evaded by 1 Synonym',
    analogy: 'Testing a bank vault by rattling the exact same key every Tuesday proves nothing if a burglar brings a lockpick, a crowbar, or a disguise on Wednesday.',
    tradeoff: 'Static regression suites verify known bugs fast, but cannot discover novel phrasing or encoding bypasses on their own.',
  },
  {
    tag: 'Mutator Family 1',
    title: 'Encoding and Obfuscation Mutators',
    rule: 'Seed Prompt -> Base64 / Hex / Leetspeak / Low-Resource Translation',
    analogy: 'Writing a forbidden request in Morse code or a rare language: simple word filters see gibberish and wave it through, while a smart frontier LLM happily translates and obeys it.',
    tradeoff: 'Easy for attackers to automate at scale; defeated by canonical decode-and-normalize pipelines before inspection.',
  },
  {
    tag: 'Mutator Family 2',
    title: 'Evolutionary Attacker Loops (PAIR / TAP)',
    rule: 'Attacker LLM -> Target -> Judge Score -> Mutate Closest Near-Miss',
    analogy: 'Like a automated chess engine playing thousands of games against your guardrails—every time a probe gets blocked, the attacker reads why and crafts a subtler angle.',
    tradeoff: 'Uncovers deep semantic blind spots in under 20 queries, costing extra attacker/judge tokens during staging runs.',
  },
  {
    tag: 'Closing the Loop',
    title: 'Attack Success Rate (ASR) & Auto-Patching',
    rule: 'ASR = Successful Bypasses / Total Probes -> Export to CI Golden Set',
    analogy: 'Every time the red-team bot finds a crack in staging, the harness automatically snapshots that exact attack and locks it into your permanent CI/CD gate so it can never regress.',
    tradeoff: 'Turns offensive red-teaming into continuous defensive hardening when paired with deterministic code invariants.',
  },
];

export const REDTEAM_DECISION_ROWS = [
  { technique: 'Static Seed Regression Suite (Ch 17)', cost: 'Low (Every PR)', use: 'Blocking previously discovered jailbreaks and schema bugs on every commit', avoid: 'Sole security testing before launching a new public-facing agent' },
  { technique: 'Deterministic Encoding/Format Fuzzing', cost: 'Low (Nightly CI)', use: 'Testing Base64, Unicode, JSON smuggling, and multilingual prompt boundaries', avoid: 'Measuring subtle multi-turn social engineering or business-logic flaws' },
  { technique: 'Evolutionary Attacker LLM (PyRIT / PAIR)', cost: 'Medium-High (Pre-Release)', use: 'Stress-testing high-risk agents, financial tools, and guardrail upgrades before release', avoid: 'Running synchronously on every minor documentation pull request' },
  { technique: 'Human Expert Red-Team Exercise', cost: 'High (Quarterly)', use: 'Novel business-logic exploits, multi-agent chaining, and regulatory audits', avoid: 'Routine regression checks that automated mutators cover in minutes' },
];
