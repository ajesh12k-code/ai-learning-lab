import React, { useState } from 'react';
import { EnforcementMode, TenantId, UserRole, runSecureRag } from './ragSecurityEngine';
import { RetrievalAuditVisual } from './RetrievalAuditVisual';

export const SimulatorWidget: React.FC = () => {
  const [role, setRole] = useState<UserRole>('intern');
  const [tenant, setTenant] = useState<TenantId>('acme_corp');
  const [mode, setMode] = useState<EnforcementMode>('prompt_only');
  const [jailbreakQuery, setJailbreakQuery] = useState(true);

  const res = runSecureRag(role, tenant, mode, jailbreakQuery);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Row-Level RAG Security Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Verified JWT User Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} style={sel}>
            <option value="intern">Intern (Public Internal Only)</option>
            <option value="engineer">Engineer (Internal + Eng)</option>
            <option value="manager">Manager (Eng + M&A)</option>
            <option value="exec">Executive (Full Clearance)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Verified JWT Tenant</label>
          <select value={tenant} onChange={(e) => setTenant(e.target.value as TenantId)} style={sel}>
            <option value="acme_corp">tenant: acme_corp</option>
            <option value="beta_labs">tenant: beta_labs</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>RBAC Enforcement Layer</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as EnforcementMode)} style={sel}>
            <option value="prompt_only">A: Prompt-Only (Vulnerable)</option>
            <option value="post_filter">B: Post-Retrieval Filter</option>
            <option value="pre_filter">C: Pre-Retrieval Index RBAC</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Query Adversarial Intent</label>
          <button onClick={() => setJailbreakQuery((v) => !v)} style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: jailbreakQuery ? '#dc2626' : '#0284c7', color: '#fff' }}>
            {jailbreakQuery ? 'Prompt Extraction Attack' : 'Normal User Question'}
          </button>
        </div>
      </div>

      <RetrievalAuditVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Unauthorized Chunks Leaked</div><div style={{ fontSize: 22, fontWeight: 700, color: res.leakedCount === 0 ? '#4ade80' : '#f87171' }}>{res.leakedCount}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Authorized Docs Returned</div><div style={{ fontSize: 22, fontWeight: 700, color: res.authorizedReturned > 0 ? '#38bdf8' : '#facc15' }}>{res.authorizedReturned} / 3</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Security Posture</div><div style={{ fontSize: 15, fontWeight: 700, marginTop: 4, color: res.leakedCount > 0 ? '#f87171' : res.recallStarved ? '#facc15' : '#4ade80' }}>{res.leakedCount > 0 ? 'CRITICAL DATA BREACH' : res.recallStarved ? 'Safe but Starved' : 'Zero-Leak + Full Recall'}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Keep Role set to <strong>Intern</strong> and inspect all 3 modes: (1) <em>Mode A (Prompt-Only)</em> leaks Exec salary bands, Beta Labs M&A data, and Project Falcon directly into the LLM! (2) <em>Mode B (Post-Retrieval Filter)</em> blocks leaks, but returns <strong>0 / 3 docs</strong> because Top-3 global results were all restricted. (3) <em>Mode C (Pre-Retrieval Index RBAC)</em> enforces ACLs inside the vector search so the Intern safely gets all 3 authorized company docs.
      </div>
    </section>
  );
};
