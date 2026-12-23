export const AUTH_BROKER_CONCEPTS = [
  {
    tag: 'Anti-Pattern',
    title: 'Static God-Mode API Keys',
    rule: '1 Shared ENV Key + Wildcard Scope (*) + Never Expires',
    analogy: 'Like taping a master skeleton key under the office doormat—if a burglar tricks one intern, they can unlock the safe, payroll, and server room.',
    tradeoff: 'Fastest to wire up during a hackathon, but turns any single agent prompt injection into a company-wide breach.',
  },
  {
    tag: 'Control 1: Time Limit',
    title: 'Short-Lived Ephemeral JWTs (TTL)',
    rule: 'exp = iat + 300 seconds (5-Minute Self-Destruct)',
    analogy: 'Like a printed visitor badge that dissolves after 5 minutes: even if an attacker steals the token from memory or logs, it is dead before they can reuse it.',
    tradeoff: 'Eliminates long-term credential theft without needing complex revocation lists, requiring agents to request fresh tokens per task.',
  },
  {
    tag: 'Control 2: Least Privilege',
    title: 'Task-Scoped Claims and Audience Binding',
    rule: 'scope: "tickets:read" + aud: "support-services"',
    analogy: 'A hotel keycard programmed solely for Room 204—even while active, the card reader on the accounting floor physically rejects it.',
    tradeoff: 'Stops lateral network movement cold, requiring engineers to declare exact read/write scopes for every agent workflow.',
  },
  {
    tag: 'Control 3: Delegation',
    title: 'OAuth2 Token Exchange (RFC 8693)',
    rule: 'User Identity + Agent Identity -> Narrow Down-Scoped Token',
    analogy: 'Instead of handing your personal passport to a courier, you go to the embassy desk and mint a single-trip authorization slip valid only for picking up one parcel.',
    tradeoff: 'Preserves full user accountability in audit logs while ensuring an agent can never exceed the human user permissions.',
  },
];

export const AUTH_DECISION_ROWS = [
  { pattern: 'Static Long-Lived API Key', blastRadius: '100% (Full network)', use: 'Local solo prototypes with mock non-sensitive data', avoid: 'Any multi-service enterprise agent or production environment' },
  { pattern: 'Long-Lived Service Account (24h)', blastRadius: 'Medium (24h replay window)', use: 'Batch ETL scripts running inside isolated private subnets', avoid: 'Autonomous agents processing untrusted user or web inputs' },
  { pattern: 'Ephemeral OAuth2 Broker (5m JWT)', blastRadius: 'Near Zero (Task-bounded)', use: 'Production autonomous agents calling internal microservices', avoid: 'Long-running batch jobs lasting hours without token refresh' },
  { pattern: 'JIT Tool Token + Human Approval', blastRadius: 'Zero on destructive ops', use: 'High-stakes write actions (wire transfers, production deploys)', avoid: 'High-frequency read-only lookups where popups stall UX' },
];
