export const FDE_CONCEPTS = [
  {
    tag: 'Role Model',
    title: 'Product Engineer vs. FDE',
    rule: 'Product Eng: 1 Tool -> Many Clients | FDE: Many Tools -> 1 Client',
    analogy: 'A product engineer builds a universal off-the-shelf oven; an FDE walks into a busy hospital kitchen, hooks up custom gas lines, and stays until dinner service runs smoothly.',
    tradeoff: 'Custom integration solves high-value enterprise blockers fast, though FDEs must feed reusable patterns back into the core product so every client does not become a one-off fork.',
  },
  {
    tag: 'Data Reality',
    title: 'Canonical Adapters and Schema Drift',
    rule: 'Legacy SQL / COBOL / Scanned PDFs -> Typed Clean Contract',
    analogy: 'Enterprise databases have 20-year-old column names that change without warning. An adapter layer translates messy customer dialects into one clean format your AI expects.',
    tradeoff: 'Adds a thin translation layer upfront, preventing silent crashes when an upstream IT team renames a field overnight.',
  },
  {
    tag: 'Resilience',
    title: 'Graceful Degradation and Human Escalation',
    rule: 'If Confidence Low OR DB Timeout -> Route to Human with Context',
    analogy: 'When a hospital database slows down or a faxed form is smudged, a safe system never guesses—it packages what it knows and hands the ticket to a nurse or analyst.',
    tradeoff: 'Increases human review volume during outages, but eliminates catastrophic hallucinations in high-stakes workflows.',
  },
  {
    tag: 'The Golden Rule',
    title: 'Production Ownership Over Demo Magic',
    rule: 'Success = Daily Active Adoption in Customer Production',
    analogy: 'Anyone can make a 95% accurate demo on five hand-picked examples. An FDE is judged solely by uptime, security sign-off, and real staff using the tool every week.',
    tradeoff: 'Requires spending 70% of effort on auth, data plumbing, and edge cases rather than tweaking model prompts.',
  },
];

export const ROLE_DECISION_ROWS = [
  { role: 'Core Product / ML Engineer', ownership: 'Owns core platform code', customer: 'Rarely customer-facing', use: 'Building generalized models, SDKs, and multi-tenant features', avoid: 'On-site legacy ERP/HL7 plumbing for a single strategic client' },
  { role: 'Solutions Architect (Pre-Sale)', ownership: 'Builds rapid prototypes', customer: 'High (pre-sale demos)', use: 'Scoping feasibility and proving value during sales cycles', avoid: 'Owning 24/7 post-sale production SLAs inside customer VPCs' },
  { role: 'Forward Deployed Engineer (FDE)', ownership: 'Owns live customer prod code', customer: 'Deeply embedded post-sale', use: 'Connecting AI to messy legacy systems, RBAC, and real workflows', avoid: 'Purely theoretical model research with zero deployment contact' },
  { role: 'IT / Consulting Integrator', ownership: 'Configures vendor software', customer: 'High (project-based)', use: 'Standard off-the-shelf rollouts with well-documented APIs', avoid: 'Frontier AI systems requiring rapid engineering feedback loops' },
];
