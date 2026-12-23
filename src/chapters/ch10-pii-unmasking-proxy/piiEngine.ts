export type ProxyMode = 'deterministic' | 'random' | 'redact';
export type PiiScenario = 'banking' | 'healthcare' | 'custom';

export interface VaultEntry { surrogate: string; category: string; raw: string; count: number; }
export interface AuditRecord { seq: number; direction: 'INBOUND_MASK' | 'OUTBOUND_UNMASK'; category: string; surrogate: string; chainHash: string; }

export interface ProxyResult {
  rawInput: string; maskedForLlm: string; llmRawReply: string; restoredReply: string;
  vault: VaultEntry[]; auditLog: AuditRecord[]; leakedCount: number; reasoningIntact: boolean;
}

export const PII_SAMPLES: Record<Exclude<PiiScenario, 'custom'>, string> = {
  banking: 'Customer SSN 123-45-6789 disputed charge on card 4532-8910-2234-9901. Confirm refund to IBAN FI2112345600000785 for SSN 123-45-6789 and email anna@nordicbank.fi.',
  healthcare: 'Patient SSN 987-65-4321 approved for clinic transfer. Bill card 4916-3301-8821-4410 and send receipt to mikko@health.fi regarding SSN 987-65-4321.',
};

const hashHex = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, '0');
};

export function runPiiProxy(text: string, mode: ProxyMode, includeContact: boolean, proxyEnabled: boolean): ProxyResult {
  const rules: { category: string; regex: RegExp; contact?: boolean }[] = [
    { category: 'SSN', regex: /\b\d{3}-\d{2}-\d{4}\b/g },
    { category: 'CARD', regex: /\b\d{4}-\d{4}-\d{4}-\d{4}\b/g },
    { category: 'IBAN', regex: /\b[A-Z]{2}\d{2}[A-Z0-9]{10,24}\b/g },
    { category: 'EMAIL', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, contact: true },
  ];
  const vaultMap = new Map<string, VaultEntry>();
  const auditLog: AuditRecord[] = [];
  let prevHash = '00000000', seq = 1, randIdx = 100;

  const logEvent = (direction: AuditRecord['direction'], category: string, surrogate: string) => {
    const chainHash = hashHex(`${prevHash}:${seq}:${direction}:${surrogate}`);
    prevHash = chainHash;
    auditLog.push({ seq: seq++, direction, category, surrogate, chainHash });
  };

  let maskedForLlm = text;
  if (proxyEnabled) {
    for (const rule of rules) {
      if (rule.contact && !includeContact) continue;
      maskedForLlm = maskedForLlm.replace(rule.regex, (match) => {
        if (mode === 'redact') { logEvent('INBOUND_MASK', rule.category, '[REDACTED]'); return '[REDACTED]'; }
        const key = mode === 'deterministic' ? `${rule.category}:${match}` : `${rule.category}:${match}:${randIdx++}`;
        let entry = vaultMap.get(key);
        if (!entry) {
          entry = { surrogate: `${rule.category}_${hashHex(key).slice(0, 6)}`, category: rule.category, raw: match, count: 0 };
          vaultMap.set(key, entry);
        }
        entry.count += 1;
        logEvent('INBOUND_MASK', rule.category, entry.surrogate);
        return entry.surrogate;
      });
    }
  }

  const vault = Array.from(vaultMap.values());
  const firstId = vault[0]?.surrogate ?? (proxyEnabled && mode === 'redact' ? '[REDACTED]' : 'customer');
  const secondId = vault[1]?.surrogate ?? 'payment method';
  const samePerson = vault.some((v) => v.count > 1)
    ? `Verified both references belong to ${firstId}.`
    : 'Warning: Could not verify if both mentions refer to the same person.';
  const llmRawReply = `Approved request for ${firstId}. Refund queued to ${secondId}. ${samePerson}`;

  let restoredReply = llmRawReply;
  if (proxyEnabled && mode !== 'redact') {
    for (const entry of vault) {
      if (restoredReply.includes(entry.surrogate)) {
        restoredReply = restoredReply.split(entry.surrogate).join(entry.raw);
        logEvent('OUTBOUND_UNMASK', entry.category, entry.surrogate);
      }
    }
  }
  const leakedCount = !proxyEnabled ? 4 : includeContact ? 0 : (text.match(/@/g)?.length ?? 0);
  return { rawInput: text, maskedForLlm, llmRawReply, restoredReply, vault, auditLog, leakedCount, reasoningIntact: !proxyEnabled || mode === 'deterministic' };
}
