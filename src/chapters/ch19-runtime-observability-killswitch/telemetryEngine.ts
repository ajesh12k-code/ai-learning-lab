export type IncidentScenario = 'runaway_loop' | 'silent_drift' | 'exfil_spike' | 'normal_traffic';
export type ContainmentPolicy = 'observe_only' | 'soft_circuit_breaker' | 'hard_kill_switch';

export interface TelemetrySpan {
  step: string;
  spanName: string;
  attributes: string;
  zScore: number;
  status: 'normal' | 'warning' | 'critical' | 'blind';
}

export interface GovernanceResult {
  scenarioTitle: string;
  spans: TelemetrySpan[];
  peakZScore: number;
  financialLossUsd: number;
  mttrLabel: string;
  systemState: 'HEALTHY' | 'CONTAINED_SAFE' | 'SILENT_DEGRADATION' | 'RUNAWAY_DAMAGE';
  diagnosis: string;
}

const SCENARIO_DATA: Record<IncidentScenario, {
  title: string;
  isIncident: boolean;
  rawLossUsd: number;
  spans: { step: string; spanName: string; attributes: string; zScore: number }[];
}> = {
  runaway_loop: {
    title: 'Incident A: Runaway Billing Loop & Token Burn Spike',
    isIncident: true,
    rawLossUsd: 4850,
    spans: [
      { step: 'T+00s', spanName: 'gen_ai.chat.completions', attributes: 'model="gpt-4.1" input_tokens=4200 latency_ms=810', zScore: 0.8 },
      { step: 'T+12s', spanName: 'gen_ai.tool.execute', attributes: 'tool="lookup_order" calls_per_min=38 (baseline: 4)', zScore: 3.1 },
      { step: 'T+24s', spanName: 'gen_ai.tool.execute', attributes: 'tool="issue_credit" repeat_loop=19 usd_queued=4850', zScore: 4.4 },
    ],
  },
  silent_drift: {
    title: 'Incident B: Upstream Provider Weight Update & Faithfulness Drift',
    isIncident: true,
    rawLossUsd: 1900,
    spans: [
      { step: 'T+01h', spanName: 'gen_ai.chat.completions', attributes: 'system_fingerprint="fp_new_991" latency_ms=940', zScore: 1.4 },
      { step: 'T+03h', spanName: 'eval.online.faithfulness', attributes: 'grounded_score=0.71 (baseline: 0.96) citation_drop=-25%', zScore: 2.8 },
      { step: 'T+05h', spanName: 'eval.online.escalation', attributes: 'human_handoff_rate=34% (baseline: 5%) hallucination_flag=true', zScore: 3.6 },
    ],
  },
  exfil_spike: {
    title: 'Incident C: Off-Hours Bulk Export & Webhook Anomaly',
    isIncident: true,
    rawLossUsd: 9500,
    spans: [
      { step: '02:14 UTC', spanName: 'gen_ai.rag.retrieve', attributes: 'rows_fetched=500 (baseline: 6) tenant="acme_corp"', zScore: 3.2 },
      { step: '02:15 UTC', spanName: 'gen_ai.tool.execute', attributes: 'tool="export_csv" payload_kb=840 (baseline: 12)', zScore: 3.9 },
      { step: '02:16 UTC', spanName: 'gen_ai.tool.execute', attributes: 'tool="send_webhook" dest="unseen-endpoint.net"', zScore: 4.7 },
    ],
  },
  normal_traffic: {
    title: 'Baseline D: Healthy Production Traffic Profile',
    isIncident: false,
    rawLossUsd: 0,
    spans: [
      { step: 'T+00s', spanName: 'gen_ai.chat.completions', attributes: 'model="gpt-4.1" input_tokens=1150 latency_ms=620', zScore: 0.4 },
      { step: 'T+02s', spanName: 'gen_ai.tool.execute', attributes: 'tool="kb_search" calls_per_min=5 latency_ms=45', zScore: 0.6 },
      { step: 'T+04s', spanName: 'eval.online.faithfulness', attributes: 'grounded_score=0.96 token_cost_usd=0.008', zScore: 0.5 },
    ],
  },
};

export function evaluateRuntimeGovernance(
  scenario: IncidentScenario,
  policy: ContainmentPolicy,
  zThreshold: number,
  otelEnabled: boolean
): GovernanceResult {
  const data = SCENARIO_DATA[scenario];
  const peakZScore = Math.max(...data.spans.map((s) => s.zScore));

  const spans: TelemetrySpan[] = data.spans.map((s) => {
    if (!otelEnabled) {
      return { ...s, status: 'blind' };
    }
    const status = s.zScore >= zThreshold ? 'critical' : s.zScore >= zThreshold - 0.7 ? 'warning' : 'normal';
    return { ...s, status };
  });

  if (!data.isIncident) {
    return {
      scenarioTitle: data.title,
      spans,
      peakZScore,
      financialLossUsd: 0,
      mttrLabel: 'N/A (Nominal)',
      systemState: 'HEALTHY',
      diagnosis: otelEnabled
        ? 'All OpenTelemetry GenAI spans within normal Z-score bounds.'
        : 'Traffic is healthy, though OTel tracing is OFF (blind to future drift).',
    };
  }

  if (!otelEnabled || peakZScore < zThreshold) {
    return {
      scenarioTitle: data.title,
      spans,
      peakZScore,
      financialLossUsd: data.rawLossUsd,
      mttrLabel: '6+ hrs (Manual Discovery)',
      systemState: scenario === 'silent_drift' ? 'SILENT_DEGRADATION' : 'RUNAWAY_DAMAGE',
      diagnosis: !otelEnabled
        ? 'BLIND SPOT: OTel GenAI spans disabled—kill-switch never received an anomaly signal!'
        : `THRESHOLD TOO HIGH: Peak Z-score (${peakZScore}) stayed below trip bar (${zThreshold}).`,
    };
  }

  if (policy === 'observe_only') {
    return {
      scenarioTitle: data.title,
      spans,
      peakZScore,
      financialLossUsd: data.rawLossUsd,
      mttrLabel: '4 hrs (Alert Ignored)',
      systemState: scenario === 'silent_drift' ? 'SILENT_DEGRADATION' : 'RUNAWAY_DAMAGE',
      diagnosis: 'Dashboard logged anomaly alert, but without an automated kill-switch the incident continued unabated.',
    };
  }

  if (policy === 'soft_circuit_breaker') {
    const partialLoss = scenario === 'exfil_spike' ? 1200 : 140;
    return {
      scenarioTitle: data.title,
      spans,
      peakZScore,
      financialLossUsd: partialLoss,
      mttrLabel: '1.8 sec (Auto-Fallback)',
      systemState: 'CONTAINED_SAFE',
      diagnosis:
        scenario === 'exfil_spike'
          ? 'Soft rate-limiter slowed requests, but active JWT remained valid until full kill-switch was engaged.'
          : 'Circuit breaker tripped automatically—capped tool rate and rolled traffic back to pinned model snapshot!',
    };
  }

  return {
    scenarioTitle: data.title,
    spans,
    peakZScore,
    financialLossUsd: 0,
    mttrLabel: '180 ms (Instant Revoke)',
    systemState: 'CONTAINED_SAFE',
    diagnosis: 'Hard Kill-Switch halted tool execution, revoked ephemeral Auth Broker JWT, and quarantined trace.',
  };
}
