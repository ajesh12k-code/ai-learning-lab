export const RAG_SEC_CONCEPTS = [
  {
    tag: 'Anti-Pattern',
    title: 'Why Prompt-Layer Security Fails',
    rule: 'System Prompt ("Do not share HR secrets") != Access Control',
    analogy: 'Handing a visitor a folder full of confidential bank files and asking them politely not to read page 2. Once secrets enter the LLM context window, prompt injections can extract them.',
    tradeoff: 'Zero engineering setup, but offers zero cryptographic or architectural protection against curious users or jailbreaks.',
  },
  {
    tag: 'Common Trap',
    title: 'Post-Retrieval Filtering (Starvation Bug)',
    rule: 'Vector Search Top-K First -> Filter by User Role Afterward',
    analogy: 'Asking a librarian for the top 3 books on finance, then confiscating all 3 at the exit because they are restricted—leaving the user empty-handed even though public books existed.',
    tradeoff: 'Stops direct text leaks, but causes empty search results ("recall starvation") and leaks metadata timing clues.',
  },
  {
    tag: 'Gold Standard',
    title: 'Pre-Retrieval Metadata RBAC Filtering',
    rule: 'Verify Signed JWT -> Push ACL Filter Into Vector Index Search',
    analogy: 'Giving the librarian your verified security badge before they walk into the vault—restricted shelves are invisible, so they return the top 3 books you are allowed to read.',
    tradeoff: 'Physically prevents unauthorized chunks from ever reaching the LLM while preserving 100% Top-K search quality.',
  },
  {
    tag: 'Multi-Tenancy',
    title: 'Cryptographic Tenant Isolation',
    rule: 'Extract tenant_id from Verified JWT (Never User Input)',
    analogy: 'Like separate safety deposit boxes in a bank: Company A and Company B can share the same building, but Company A keys never even touch Company B locks.',
    tradeoff: 'Prevents catastrophic cross-customer data leaks in B2B SaaS platforms; requires syncing document ACLs when permissions change.',
  },
];

export const RAG_DECISION_ROWS = [
  { strategy: 'Pre-Retrieval Metadata Filtering (Single Index)', scale: 'Up to 10M+ chunks', use: 'Enterprise internal RAG with dynamic user roles, departments, and groups', avoid: 'Ultra-regulated clients requiring physical hardware/index isolation' },
  { strategy: 'Namespace / Index-Per-Tenant Isolation', scale: 'Hundreds of tenants', use: 'B2B SaaS platforms where each enterprise customer wants strict isolation', avoid: 'Millions of tiny free-tier users (creates index overhead)' },
  { strategy: 'Post-Retrieval Application Filtering', scale: 'Small prototypes', use: 'Temporary glue when calling a legacy search API lacking metadata filters', avoid: 'Production systems where Top-K accuracy and latency matter' },
  { strategy: 'Prompt-Only Confidentiality Instructions', scale: 'Public data only', use: 'Public documentation bots where every indexed chunk is 100% public', avoid: 'Any system indexing HR, finance, legal, medical, or multi-tenant data' },
];
