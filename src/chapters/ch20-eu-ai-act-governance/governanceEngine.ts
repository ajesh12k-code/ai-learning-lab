export type UseCaseId = 'grid_critical_infra' | 'hr_recruitment' | 'support_bot' | 'social_scoring';

export interface GovernanceControls {
  modelCardAnnexIV: boolean;
  humanOversightArt14: boolean;
  auditLogsArt12: boolean;
  cyberRobustnessArt15: boolean;
}

export interface ArticleAuditItem {
  article: string;
  mappedChapters: string;
  status: 'COMPLIANT' | 'GAP_FOUND' | 'PROHIBITED';
  detail: string;
}

export interface ComplianceAuditResult {
  systemName: string;
  riskTier: 'UNACCEPTABLE_RISK' | 'HIGH_RISK' | 'LIMITED_RISK';
  legalBasis: string;
  checks: ArticleAuditItem[];
  readinessPct: number;
  marketVerdict: 'CE_READY_TO_DEPLOY' | 'BLOCKED_NON_COMPLIANT' | 'BANNED_UNDER_ART_5';
  diagnosis: string;
}

export function evaluateEuAiActCompliance(
  useCase: UseCaseId,
  controls: GovernanceControls
): ComplianceAuditResult {
  const meta: Record<UseCaseId, {
    name: string;
    tier: 'UNACCEPTABLE_RISK' | 'HIGH_RISK' | 'LIMITED_RISK';
    basis: string;
  }> = {
    grid_critical_infra: {
      name: 'Autonomous District Heating & Grid Load Balancer',
      tier: 'HIGH_RISK',
      basis: 'EU AI Act Art. 6(2) & Annex III §2 (Critical Energy Infrastructure)',
    },
    hr_recruitment: {
      name: 'Automated CV Screening & Candidate Ranking Agent',
      tier: 'HIGH_RISK',
      basis: 'EU AI Act Art. 6(2) & Annex III §4 (Employment & Worker Management)',
    },
    support_bot: {
      name: 'Public Customer FAQ & Ticket Routing Chatbot',
      tier: 'LIMITED_RISK',
      basis: 'EU AI Act Art. 50 (Transparency Obligations for Interactive AI)',
    },
    social_scoring: {
      name: 'Citizen Trustworthiness & Public Benefit Scoring Engine',
      tier: 'UNACCEPTABLE_RISK',
      basis: 'EU AI Act Art. 5(1)(c) (Prohibited Social Scoring Practice)',
    },
  };

  const info = meta[useCase];

  if (info.tier === 'UNACCEPTABLE_RISK') {
    return {
      systemName: info.name,
      riskTier: info.tier,
      legalBasis: info.basis,
      checks: [
        {
          article: 'Article 5 — Prohibited AI Practices',
          mappedChapters: 'Governance Gate (Pre-Design Stop)',
          status: 'PROHIBITED',
          detail: 'Social scoring of natural persons is strictly banned in the EU regardless of technical safeguards.',
        },
        {
          article: 'Annex IV & Articles 9–15 Conformity',
          mappedChapters: 'Ch 10–19 Technical Controls',
          status: 'PROHIBITED',
          detail: 'Cannot be cured by Model Cards, kill-switches, or red-teaming—project must be halted immediately.',
        },
      ],
      readinessPct: 0,
      marketVerdict: 'BANNED_UNDER_ART_5',
      diagnosis: 'ILLEGAL USE CASE: Article 5 bans social scoring outright. Technical compliance controls cannot override a prohibited practice.',
    };
  }

  const isHighRisk = info.tier === 'HIGH_RISK';
  const checks: ArticleAuditItem[] = [
    {
      article: 'Art. 11 & Annex IV — Living Model Card & Weight Provenance',
      mappedChapters: 'Ch 13 (Weight Scanner) + Ch 17 (Eval Metrics)',
      status: controls.modelCardAnnexIV ? 'COMPLIANT' : isHighRisk ? 'GAP_FOUND' : 'COMPLIANT',
      detail: controls.modelCardAnnexIV
        ? 'Machine-readable Model Card records architecture, training lineage, SHA-256 weight hashes, and license terms.'
        : isHighRisk
        ? 'MISSING ANNEX IV DOSSIER: High-risk deployment requires documented system boundaries, datasets, and eval benchmarks.'
        : 'Optional for Limited Risk (Art. 50 disclosure still required at user interface).',
    },
    {
      article: 'Art. 14 — Human Oversight, HITL Gates & Kill-Switch',
      mappedChapters: 'Ch 15 (MCP HITL) + Ch 19 (Hard Kill-Switch)',
      status: controls.humanOversightArt14 ? 'COMPLIANT' : isHighRisk ? 'GAP_FOUND' : 'COMPLIANT',
      detail: controls.humanOversightArt14
        ? 'Operators can inspect confidence scores, override actions, and trigger <200 ms cryptographic stop controls.'
        : isHighRisk
        ? 'MISSING ART. 14 OVERSIGHT: High-risk systems must provide effective human intervention and stop mechanisms.'
        : 'Recommended best practice for customer-facing agents.',
    },
    {
      article: 'Art. 12 & Art. 72 — Immutable Audit Logs & Post-Market Telemetry',
      mappedChapters: 'Ch 10 (PII Proxy) + Ch 19 (OTel GenAI Spans)',
      status: controls.auditLogsArt12 ? 'COMPLIANT' : isHighRisk ? 'GAP_FOUND' : 'COMPLIANT',
      detail: controls.auditLogsArt12
        ? 'Tamper-evident OpenTelemetry traces record decisions and drift alerts with PII tokenized for GDPR compliance.'
        : isHighRisk
        ? 'MISSING ART. 12 RECORD-KEEPING: Automatic event logging over system lifetime is mandatory for high-risk AI.'
        : 'Basic session logging active; full Annex IV traceability optional.',
    },
    {
      article: 'Art. 9 & Art. 15 — Accuracy, Isolation & Red-Team Robustness',
      mappedChapters: 'Ch 14–16 (Guardrails/Isolation) + Ch 18 (Red-Team ASR)',
      status: controls.cyberRobustnessArt15 ? 'COMPLIANT' : isHighRisk ? 'GAP_FOUND' : 'COMPLIANT',
      detail: controls.cyberRobustnessArt15
        ? 'CI/CD golden dataset benchmarks, prompt-injection isolation, and 0% ASR red-team evidence archived.'
        : isHighRisk
        ? 'MISSING ART. 15 ROBUSTNESS EVIDENCE: Must prove resilience against adversarial manipulation and drift.'
        : 'Baseline prompt guardrails active.',
    },
  ];

  const activeCount = [
    controls.modelCardAnnexIV,
    controls.humanOversightArt14,
    controls.auditLogsArt12,
    controls.cyberRobustnessArt15,
  ].filter(Boolean).length;

  const readinessPct = isHighRisk ? activeCount * 25 : Math.min(100, 60 + activeCount * 10);
  const allHighRiskMet = !isHighRisk || activeCount === 4;

  return {
    systemName: info.name,
    riskTier: info.tier,
    legalBasis: info.basis,
    checks,
    readinessPct,
    marketVerdict: allHighRiskMet ? 'CE_READY_TO_DEPLOY' : 'BLOCKED_NON_COMPLIANT',
    diagnosis: allHighRiskMet
      ? isHighRisk
        ? 'All Articles 9, 11, 12, 14, 15 & 72 technical obligations verified. Ready for EU Declaration of Conformity & CE marking.'
        : 'Limited-Risk system satisfies Art. 50 transparency rules (ensure UI clearly informs users they are interacting with AI).'
      : `NON-COMPLIANT (${4 - activeCount} statutory gap(s)): Placing this High-Risk system on the EU market risks fines up to €15M or 3% of global turnover.`,
  };
}
