export const GOVERNANCE_CONCEPTS = [
  {
    tag: 'Legal Framework',
    title: 'The EU AI Act Risk-Based Pyramid',
    rule: 'Unacceptable (Banned) > High-Risk (Annex III) > Limited Risk (Art. 50) > Minimal',
    analogy: 'Like aviation and medical device regulation: a toy paper airplane needs no license, a passenger chatbot needs clear labeling, and an autopilot or clinical triage model requires strict safety certification.',
    tradeoff: 'Focuses heavy compliance engineering where fundamental rights and physical safety are at stake without slowing down low-risk internal tools.',
  },
  {
    tag: 'Artifact 1: Annex IV',
    title: 'Living Model Cards & Lineage Manifests',
    rule: 'Model Card = Intended Use + Eval Metrics + SHA-256 Weights + License',
    analogy: 'Like a nutritional label and engineering blueprint combined—documenting what data trained the model, where it fails, its cryptographic hash (Ch 13), and commercial license rights.',
    tradeoff: 'Eliminates tribal knowledge and satisfies EU AI Act Article 11 technical documentation requirements automatically when generated in CI/CD.',
  },
  {
    tag: 'Artifact 2: Compliance-as-Code',
    title: 'Mapping Engineering Controls to Legal Articles',
    rule: 'Ch 10–19 Security & Eval Stack = Auditable Proof for Articles 9–15',
    analogy: 'Instead of writing 100-page Word documents that go stale on day two, your CI/CD eval scores (Ch 17), red-team ASR logs (Ch 18), and OTel traces (Ch 19) serve as live compliance evidence.',
    tradeoff: 'Turns regulatory audits from panicked fire drills into automated exports from your existing security and observability pipelines.',
  },
  {
    tag: 'Artifact 3: Lifecycle Duty',
    title: 'Human Oversight (Art. 14) & Post-Market Monitoring (Art. 72)',
    rule: 'Override UI + <200 ms Kill-Switch + Continuous Drift & Incident Reporting',
    analogy: 'Certification on launch day is not the finish line: operators must be able to hit an emergency stop button anytime, and drift alerts must trigger formal incident reviews.',
    tradeoff: 'Combines GDPR privacy (via PII masking in Ch 10) with AI safety accountability across the system’s entire operational lifespan.',
  },
];

export const GOVERNANCE_MATRIX_ROWS = [
  { tier: 'Unacceptable Risk (Art. 5: Social Scoring, Subliminal Harm)', obligation: 'Strict Prohibition (Up to €35M / 7% fine)', engineering: 'Halt project at architecture review—no technical mitigation permits deployment', audit: 'Pre-procurement ethics & legal screening sign-off' },
  { tier: 'High-Risk AI (Annex III: Energy Grids, HR, Credit, Health)', obligation: 'Full Conformity Assessment + CE Mark + EU DB', engineering: 'Annex IV Model Card, PII-masked OTel logs (Art. 12), HITL & Kill-Switch (Art. 14), Red-Team ASR (Art. 15)', audit: 'Continuous CI/CD evidence bundle + Art. 72 post-market drift monitor' },
  { tier: 'General-Purpose AI (GPAI) & Systemic Models (Art. 51–55)', obligation: 'Training Data Summary, Copyright Policy & Red-Teaming', engineering: 'Weight signing (Ch 13), adversarial evals (Ch 18), and downstream integrator Model Cards', audit: 'Versioned technical dossier + systemic incident reporting' },
  { tier: 'Limited Risk (Art. 50: Customer Chatbots & Synthetic Media)', obligation: 'Clear User Disclosure & Content Watermarking', engineering: 'Explicit "AI Assistant" UI banner, C2PA/metadata provenance, and basic prompt guardrails', audit: 'UI disclosure check + standard telemetry logs' },
];
