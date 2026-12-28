export const OBSERVABILITY_CONCEPTS = [
  {
    tag: 'Telemetry Standard',
    title: 'OpenTelemetry GenAI Semantic Spans',
    rule: 'Trace Prompt -> Model Latency + Token Burn + Tool Calls + Eval Score',
    analogy: 'Like an aircraft black-box flight recorder: every model call, tool invocation, and token count gets a structured timestamped span so engineers can replay any failure step-by-step.',
    tradeoff: 'Adds ~1-2% async collector overhead while eliminating black-box guesswork when debugging multi-step agents.',
  },
  {
    tag: 'Drift Detection',
    title: 'Statistical Behavioral Drift (Z-Score)',
    rule: 'Z = (Live_Metric - Rolling_Baseline_Mean) / Baseline_StdDev',
    analogy: 'If a support agent normally makes 4 database reads per minute and suddenly makes 38, or citation accuracy drops 25% after an API update, statistical monitors flag the shift automatically.',
    tradeoff: 'Setting Z-thresholds too low causes noisy false alarms; setting them too high lets slow-burn drift slip past.',
  },
  {
    tag: 'Automated Defense',
    title: 'Tiered Circuit Breakers & Model Fallback',
    rule: 'Trip Breaker -> Throttle Tool Rate OR Roll Back to Pinned Snapshot',
    analogy: 'Just like a surge protector on home electronics: when voltage (token spend or error rate) spikes abnormally, the breaker trips in milliseconds before expensive hardware burns out.',
    tradeoff: 'Protects budgets and SLAs automatically during traffic spikes or upstream provider regressions without waking humans at 3 AM.',
  },
  {
    tag: 'Emergency Stop',
    title: 'Cryptographic Kill-Switch & JWT Revocation',
    rule: 'Kill Switch -> Disable Tool Gateway + Revoke Ephemeral Tokens + Freeze',
    analogy: 'A true kill-switch does not politely ask the LLM to stop—it cuts power at the Auth Broker (Ch 12) and MCP Gateway (Ch 15) so compromised agents lose all tool access in under 200 ms.',
    tradeoff: 'Pauses affected workflows immediately until on-call review, preventing runaway financial or data-exfiltration damage.',
  },
];

export const GOVERNANCE_DECISION_ROWS = [
  { control: 'Passive Log Dashboards (Observe-Only)', mttr: 'Hours (Manual)', use: 'Early internal betas with low financial and data-privacy exposure', avoid: 'Autonomous agents with write tools, billing APIs, or external webhooks' },
  { control: 'Online Shadow Evals + Drift Alerts', mttr: '15 to 60 min', use: 'Detecting silent upstream model updates, RAG decay, and quality drift', avoid: 'Fast-moving security exploits or runaway infinite billing loops' },
  { control: 'Soft Circuit Breaker + Snapshot Fallback', mttr: '1 to 3 sec', use: 'Token-budget caps, rate-limit protection, and automatic model version rollback', avoid: 'Active credential compromise where tokens must be revoked immediately' },
  { control: 'Hard Kill-Switch + Auth Broker Revocation', mttr: '< 200 ms', use: 'High-stakes finance, healthcare, robotics, and regulated EU AI Act systems', avoid: 'Non-critical read-only bots where minor anomalies do not justify hard stops' },
];
