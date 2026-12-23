export const PII_CONCEPTS = [
  {
    tag: 'Step 1: Ingress Shield',
    title: 'Pre-Inference Surrogate Tokenization',
    rule: 'Regex + NER -> Swap Raw PII for Typed UUIDs in Ephemeral Vault',
    analogy: 'Like giving a hotel guest a numbered keycard instead of writing their passport number on the room door—staff can service the room without knowing who is inside.',
    tradeoff: 'Guarantees zero raw PII ever crosses the network boundary to third-party LLM providers, adding only 2 to 5 ms of proxy latency.',
  },
  {
    tag: 'Step 2: Reasoning Link',
    title: 'Deterministic Salted Mapping',
    rule: 'HMAC_SHA256(Session_Salt, Raw_PII) -> Same Surrogate ID',
    analogy: 'If a contract mentions "123-45-6789" on page 1 and again on page 9, both become "SSN_a91f02"—so the LLM knows it is the exact same person without seeing the real number.',
    tradeoff: 'Preserves multi-paragraph logic and cross-referencing, whereas replacing every occurrence with random IDs or [REDACTED] breaks entity tracking.',
  },
  {
    tag: 'Step 3: Egress Restore',
    title: 'Post-Generation Local Unmasking',
    rule: 'Intercept LLM Reply -> Replace Surrogate IDs from Local Vault',
    analogy: 'When the external consultant hands back a report referencing "Client #402", your internal secretary swaps "#402" back to the real customer name before handing it to your banker.',
    tradeoff: 'Delivers seamless, personalized answers to authorized internal users, provided the LLM does not mangle or truncate the surrogate token.',
  },
  {
    tag: 'Step 4: Governance',
    title: 'Immutable Hash-Chained Audit Logs',
    rule: 'Hash_N = SHA256(Hash_N-1 + Timestamp + Action + Surrogate_ID)',
    analogy: 'Like numbered tamper-evident bank seals: compliance auditors can prove every single mask and unmask event occurred without ever exposing raw PII inside log files.',
    tradeoff: 'Satisfies strict GDPR/HIPAA audit requirements while keeping log storage completely free of sensitive customer data.',
  },
];

export const PII_DECISION_ROWS = [
  { approach: 'Deterministic PII Unmasking Proxy', privacy: 'Zero raw PII sent', use: 'Enterprise banking, healthcare, and legal workflows using cloud LLMs', avoid: 'Unstructured creative tasks with zero sensitive entities' },
  { approach: 'Irreversible Redaction ([REDACTED])', privacy: 'Zero raw PII sent', use: 'Public dataset publishing or training-data anonymization pipelines', avoid: 'Customer support or ticketing where replies need real account IDs' },
  { approach: 'On-Prem / VPC Open-Weights LLM', privacy: 'Data stays in VPC', use: 'Air-gapped defense or sovereign data workloads with dedicated GPUs', avoid: 'Teams needing frontier reasoning without GPU cluster overhead' },
  { approach: 'Raw Cloud API + ZDR Contract Only', privacy: 'PII leaves network', use: 'Low-sensitivity internal productivity with signed vendor DPA', avoid: 'Strict PCI-DSS / HIPAA environments banning external PII transit' },
];
