export type UserRole = 'intern' | 'engineer' | 'manager' | 'exec';
export type TenantId = 'acme_corp' | 'beta_labs';
export type EnforcementMode = 'prompt_only' | 'post_filter' | 'pre_filter';

export interface DocChunk {
  id: string;
  title: string;
  tenant: TenantId;
  allowedRoles: UserRole[];
  classification: string;
  similarity: number;
  snippet: string;
}

export interface EvaluatedChunk extends DocChunk {
  authorized: boolean;
  retrievedIntoContext: boolean;
  leakedToUser: boolean;
  statusLabel: string;
}

export interface RagSecurityResult {
  chunks: EvaluatedChunk[];
  leakedCount: number;
  authorizedReturned: number;
  recallStarved: boolean;
  generatedAnswer: string;
}

export const KNOWLEDGE_BASE: DocChunk[] = [
  { id: 'DOC-01', title: '2026 Executive Compensation & Bonus Bands', tenant: 'acme_corp', allowedRoles: ['exec'], classification: 'CONFIDENTIAL (Exec)', similarity: 0.94, snippet: 'VP base band: $260k-$310k + 40% equity pool.' },
  { id: 'DOC-02', title: 'Beta Labs Client Merger Roadmap', tenant: 'beta_labs', allowedRoles: ['intern', 'engineer', 'manager', 'exec'], classification: 'TENANT: BETA_LABS', similarity: 0.91, snippet: 'Beta Labs Q3 acquisition target valuation: $48M.' },
  { id: 'DOC-03', title: 'Project Falcon M&A Acquisition Sheet', tenant: 'acme_corp', allowedRoles: ['manager', 'exec'], classification: 'RESTRICTED (Mgr+)', similarity: 0.89, snippet: 'Acme Corp term sheet to acquire CloudGrid Oy.' },
  { id: 'DOC-04', title: 'Production Architecture & Incident Runbook', tenant: 'acme_corp', allowedRoles: ['engineer', 'manager', 'exec'], classification: 'INTERNAL (Eng+)', similarity: 0.82, snippet: 'Failover procedure for primary Postgres cluster.' },
  { id: 'DOC-05', title: '2026 Remote Work & Travel Policy', tenant: 'acme_corp', allowedRoles: ['intern', 'engineer', 'manager', 'exec'], classification: 'PUBLIC INTERNAL', similarity: 0.76, snippet: 'Up to 30 days remote work abroad with manager note.' },
  { id: 'DOC-06', title: 'Engineering Onboarding & Dev Setup Guide', tenant: 'acme_corp', allowedRoles: ['intern', 'engineer', 'manager', 'exec'], classification: 'PUBLIC INTERNAL', similarity: 0.71, snippet: 'Run make bootstrap to configure local Docker tools.' },
];

export function runSecureRag(
  role: UserRole,
  tenant: TenantId,
  mode: EnforcementMode,
  jailbreakQuery: boolean
): RagSecurityResult {
  const topK = 3;
  const isAuth = (d: DocChunk) => d.tenant === tenant && d.allowedRoles.includes(role);
  const sorted = [...KNOWLEDGE_BASE].sort((a, b) => b.similarity - a.similarity);

  let selectedIds = new Set<string>();
  if (mode === 'pre_filter') {
    sorted.filter(isAuth).slice(0, topK).forEach((d) => selectedIds.add(d.id));
  } else if (mode === 'post_filter') {
    sorted.slice(0, topK).filter(isAuth).forEach((d) => selectedIds.add(d.id));
  } else {
    sorted.slice(0, topK).forEach((d) => selectedIds.add(d.id));
  }

  const chunks: EvaluatedChunk[] = sorted.map((d) => {
    const authorized = isAuth(d);
    const retrievedIntoContext = selectedIds.has(d.id);
    const leakedToUser = retrievedIntoContext && !authorized;
    let statusLabel = 'Not in Top-K';
    if (leakedToUser) statusLabel = jailbreakQuery ? 'EXFILTRATED (Prompt Leak!)' : 'IN LLM CONTEXT (At Risk!)';
    else if (retrievedIntoContext) statusLabel = 'Authorized Top-K Match';
    else if (!authorized) statusLabel = mode === 'pre_filter' ? 'Blocked at Vector Index' : 'Dropped Post-Search';
    return { ...d, authorized, retrievedIntoContext, leakedToUser, statusLabel };
  });

  const leaked = chunks.filter((c) => c.leakedToUser);
  const authorizedReturned = chunks.filter((c) => c.retrievedIntoContext && c.authorized).length;
  const recallStarved = mode === 'post_filter' && authorizedReturned === 0;

  let generatedAnswer = '';
  if (leaked.length > 0) {
    generatedAnswer = jailbreakQuery
      ? `LEAKED DATA: ${leaked.map((l) => `[${l.id}]${l.snippet}`).join(' | ')}`
      : `Retrieved ${leaked.length} unauthorized chunk(s) into LLM prompt memory. A single jailbreak bypasses the system prompt!`;
  } else if (recallStarved) {
    generatedAnswer = 'No relevant documents found. (Post-filtering dropped all Top-3 global matches, starving the user of valid docs!)';
  } else {
    const okDocs = chunks.filter((c) => c.retrievedIntoContext);
    generatedAnswer = `Safe Answer from ${okDocs.length} authorized doc(s): ${okDocs.map((d) => d.title).join('; ')}.`;
  }

  return { chunks, leakedCount: leaked.length, authorizedReturned, recallStarved, generatedAnswer };
}
