export type CustomerDomain = 'hospital' | 'bank' | 'grid';

export interface FdeConfig {
  domain: CustomerDomain;
  schemaDrift: boolean;
  messyPdf: boolean;
  dbTimeout: boolean;
  adapterLayer: boolean;
  gracefulFallback: boolean;
  rbacWrapper: boolean;
}

export interface StageStatus {
  name: string;
  state: 'ok' | 'degraded' | 'failed';
  detail: string;
}

export interface FdeRunMetrics {
  stages: StageStatus[];
  prodReliability: number;
  latencyMs: number;
  escalationRate: number;
  verdict: string;
}

const DOMAIN_LABELS: Record<CustomerDomain, { source: string; policy: string }> = {
  hospital: { source: 'Legacy HL7 SQL + Scanned Discharge PDFs', policy: 'HIPAA Ward-Level RBAC' },
  bank: { source: 'Mainframe Core DB + Unstructured Policy PDFs', policy: 'GDPR + Banking Audit Gate' },
  grid: { source: 'Noisy SCADA Telemetry + Equipment Manuals', policy: 'Operator Shift Isolation' },
};

export function simulateFdeDeployment(cfg: FdeConfig): FdeRunMetrics {
  const meta = DOMAIN_LABELS[cfg.domain];
  const stages: StageStatus[] = [];
  let reliability = 98;
  let latencyMs = 320;
  let escalationRate = 4;

  // Stage 1: Messy Customer Data Sources
  const faults = [cfg.schemaDrift && 'Schema Drift', cfg.messyPdf && 'OCR Noise', cfg.dbTimeout && 'DB Timeout'].filter(Boolean);
  stages.push({
    name: '1. Customer Environment',
    state: faults.length === 0 ? 'ok' : 'degraded',
    detail: faults.length === 0 ? `${meta.source} (Nominal)` : `${meta.source} — Active faults: ${faults.join(', ')}`,
  });

  // Stage 2: Canonical Adapter & RBAC Shield
  if (!cfg.rbacWrapper) {
    reliability -= 35;
    stages.push({ name: '2. Adapter and RBAC Shield', state: 'failed', detail: `BLOCKED BY SECURITY: Missing ${meta.policy}` });
  } else if (cfg.schemaDrift && !cfg.adapterLayer) {
    reliability -= 42;
    stages.push({ name: '2. Adapter and RBAC Shield', state: 'failed', detail: 'CRASH: KeyError on renamed legacy SQL column' });
  } else {
    if (cfg.adapterLayer) latencyMs += 45;
    stages.push({
      name: '2. Adapter and RBAC Shield',
      state: 'ok',
      detail: cfg.adapterLayer ? `Normalized schema + enforced ${meta.policy}` : `${meta.policy} active (no drift detected)`,
    });
  }

  // Stage 3: Resilience, Fallback & Human Escalation
  if (cfg.dbTimeout && !cfg.gracefulFallback) {
    reliability -= 40;
    latencyMs += 4500;
    stages.push({ name: '3. AI and Fallback Router', state: 'failed', detail: '504 Gateway Timeout: Agent hung waiting for legacy DB' });
  } else if (cfg.messyPdf && !cfg.gracefulFallback) {
    reliability -= 28;
    stages.push({ name: '3. AI and Fallback Router', state: 'degraded', detail: 'Hallucination risk: LLM guessed unreadable OCR table values' });
  } else if ((cfg.dbTimeout || cfg.messyPdf) && cfg.gracefulFallback) {
    escalationRate = 22;
    latencyMs += 180;
    stages.push({ name: '3. AI and Fallback Router', state: 'degraded', detail: 'Safe Fallback: Low-confidence items routed to human queue' });
  } else {
    stages.push({ name: '3. AI and Fallback Router', state: 'ok', detail: 'Grounded synthesis with deterministic citation checks' });
  }

  const prodReliability = Math.max(8, reliability);
  const verdict = prodReliability >= 90 ? 'Production Ready (SLA Met)' : prodReliability >= 65 ? 'Degraded but Safe (Human Escalation)' : 'Production Outage / Blocked';
  return { stages, prodReliability, latencyMs, escalationRate, verdict };
}
