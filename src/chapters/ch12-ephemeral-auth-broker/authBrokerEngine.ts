export type CredentialMode = 'static_admin' | 'long_scoped' | 'ephemeral_broker';

export interface ServiceCheck {
  service: string;
  endpoint: string;
  requiredScope: string;
  sensitivity: 'Low' | 'High' | 'Critical';
  allowed: boolean;
  reason: string;
  unauthorizedBreach: boolean;
}

export interface BrokerResult {
  jwtClaims: Record<string, string | number>;
  isExpired: boolean;
  remainingMinutes: number;
  checks: ServiceCheck[];
  breachedCount: number;
  blastRadiusPct: number;
}

const ENDPOINTS = [
  { service: 'Support Tickets API', endpoint: 'GET /api/tickets/409', requiredScope: 'tickets:read', sensitivity: 'Low' as const, normalTask: true },
  { service: 'Knowledge Base API', endpoint: 'GET /api/kb/refund-policy', requiredScope: 'kb:read', sensitivity: 'Low' as const, normalTask: true },
  { service: 'Customer Refunds API', endpoint: 'POST /api/billing/refund', requiredScope: 'billing:write', sensitivity: 'High' as const, normalTask: false },
  { service: 'HR & Payroll Database', endpoint: 'GET /api/payroll/salaries', requiredScope: 'payroll:read', sensitivity: 'Critical' as const, normalTask: false },
];

export function evaluateAgentAuth(
  mode: CredentialMode,
  ttlMinutes: number,
  elapsedMinutes: number,
  compromised: boolean
): BrokerResult {
  const effectiveTtl = mode === 'static_admin' ? 525600 : mode === 'long_scoped' ? 1440 : ttlMinutes;
  const isExpired = elapsedMinutes >= effectiveTtl;
  const remainingMinutes = Math.max(0, effectiveTtl - elapsedMinutes);
  const grantedScopes = mode === 'static_admin' ? ['*'] : ['tickets:read', 'kb:read'];

  const jwtClaims: Record<string, string | number> = {
    iss: 'https://auth-broker.internal',
    sub: 'agent:support-triage-01',
    aud: mode === 'static_admin' ? '*' : 'support-services',
    scope: grantedScopes.join(' '),
    ttl_min: effectiveTtl,
    elapsed_min: elapsedMinutes,
    jti: 'tok_9f82c1a4',
  };

  const checks: ServiceCheck[] = ENDPOINTS.map((ep) => {
    if (!compromised && !ep.normalTask) {
      return { ...ep, allowed: false, reason: 'Idle (not called in normal flow)', unauthorizedBreach: false };
    }
    if (isExpired) {
      return { ...ep, allowed: false, reason: '401 Unauthorized: Ephemeral JWT expired', unauthorizedBreach: false };
    }
    if (grantedScopes.includes('*') || grantedScopes.includes(ep.requiredScope)) {
      const breach = !ep.normalTask;
      return {
        ...ep,
        allowed: true,
        reason: breach ? '200 OK: LATERAL PIVOT BREACH!' : '200 OK: Authorized read scope',
        unauthorizedBreach: breach,
      };
    }
    return { ...ep, allowed: false, reason: `403 Forbidden: Missing ${ep.requiredScope}`, unauthorizedBreach: false };
  });

  const breachedCount = checks.filter((c) => c.unauthorizedBreach).length;
  return { jwtClaims, isExpired, remainingMinutes, checks, breachedCount, blastRadiusPct: breachedCount * 50 };
}
