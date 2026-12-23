export type ScenarioId = 'bugfix' | 'flaky_api' | 'hotfix';

export interface LoopStep {
  turn: number;
  thought: string;
  toolName: string | null;
  toolArgs: string;
  observation: string;
  isError: boolean;
  tokensUsed: number;
}

export interface LoopRunResult {
  steps: LoopStep[];
  status: 'completed' | 'max_turns' | 'loop_halted';
  totalTokens: number;
  summary: string;
}

export function simulateAgentLoop(
  scenario: ScenarioId,
  maxTurns: number,
  injectError: boolean,
  loopBreaker: boolean
): LoopRunResult {
  const rawSteps: Omit<LoopStep, 'turn'>[] = [];

  if (scenario === 'bugfix') {
    rawSteps.push({
      thought: 'Locate the failing authentication test file first.',
      toolName: 'search_files', toolArgs: '{"pattern": "auth.test.ts"}',
      observation: 'Found: src/auth/auth.test.ts (line 42 failing)', isError: false, tokensUsed: 240,
    });
    rawSteps.push({
      thought: 'Read auth.test.ts to inspect the expected token format.',
      toolName: 'read_file', toolArgs: '{"path": "src/auth/auth.test.ts"}',
      observation: injectError ? 'Error: Permission denied reading .env.test' : 'Expected prefix "Bearer " but got "Token "',
      isError: injectError, tokensUsed: 380,
    });
    if (injectError) {
      rawSteps.push({
        thought: 'Recovering from error: read src/auth/login.ts directly instead.',
        toolName: 'read_file', toolArgs: '{"path": "src/auth/login.ts"}',
        observation: 'Line 18 returns `Token ${jwt}` instead of `Bearer ${jwt}`.', isError: false, tokensUsed: 410,
      });
    }
    rawSteps.push({
      thought: 'Patch login.ts to return the Bearer prefix.',
      toolName: 'edit_file', toolArgs: '{"path": "src/auth/login.ts", "replace": "Bearer "}',
      observation: 'File updated successfully (1 line changed).', isError: false, tokensUsed: 310,
    });
    rawSteps.push({
      thought: 'Run test suite to verify the fix before finishing.',
      toolName: 'run_tests', toolArgs: '{"suite": "auth"}',
      observation: 'PASS: 14/14 tests passing in 0.8s.', isError: false, tokensUsed: 290,
    });
    rawSteps.push({
      thought: 'All tests pass. Ready to report the solution.',
      toolName: null, toolArgs: '',
      observation: 'Fixed auth header prefix in login.ts; all 14 unit tests pass.', isError: false, tokensUsed: 180,
    });
  } else if (scenario === 'flaky_api') {
    rawSteps.push({
      thought: 'Look up invoice #8841 in the billing database.',
      toolName: 'query_db', toolArgs: '{"invoice_id": 8841}',
      observation: injectError ? 'Error 503: Replica timeout after 2000ms' : 'Invoice #8841: Paid ($420.00)',
      isError: injectError, tokensUsed: 260,
    });
    if (injectError) {
      for (let i = 0; i < 6; i++) {
        rawSteps.push({
          thought: 'Retrying identical query against billing database...',
          toolName: 'query_db', toolArgs: '{"invoice_id": 8841}',
          observation: 'Error 503: Replica timeout after 2000ms', isError: true, tokensUsed: 290,
        });
      }
    }
    rawSteps.push({
      thought: 'Have verified invoice record. Formulating user reply.',
      toolName: null, toolArgs: '',
      observation: 'Invoice #8841 was paid in full ($420.00).', isError: false, tokensUsed: 160,
    });
  } else {
    const plan = [
      ['check_git_status', '{}', 'Branch clean on commit a91f2c'],
      ['read_file', '{"path": "config/prod.yaml"}', 'replicas: 3, timeout_ms: 500'],
      ['edit_file', '{"path": "config/prod.yaml", "timeout_ms": 1500}', 'Updated timeout_ms to 1500'],
      ['run_smoke_test', '{"env": "staging"}', 'Staging healthcheck 200 OK'],
      ['request_approval', '{"ticket": "OPS-19"}', 'Approved by on-call policy'],
    ];
    for (const [tool, args, obs] of plan) {
      rawSteps.push({ thought: `Executing step: ${tool}`, toolName: tool, toolArgs: args, observation: obs, isError: false, tokensUsed: 275 });
    }
    rawSteps.push({ thought: 'All checks passed.', toolName: null, toolArgs: '', observation: 'Hotfix verified and staged safely.', isError: false, tokensUsed: 170 });
  }

  const steps: LoopStep[] = [];
  let totalTokens = 0;
  let repeatCount = 0;
  let lastSig = '';

  for (let i = 0; i < rawSteps.length; i++) {
    if (steps.length >= maxTurns) {
      return { steps, status: 'max_turns', totalTokens, summary: `Stopped at max_turns (${maxTurns}) before finishing.` };
    }
    const item = rawSteps[i];
    const sig = `${item.toolName}:${item.toolArgs}`;
    repeatCount = item.toolName && sig === lastSig ? repeatCount + 1 : 0;
    lastSig = sig;
    totalTokens += item.tokensUsed;
    steps.push({ ...item, turn: i + 1 });

    if (loopBreaker && repeatCount >= 2) {
      return { steps, status: 'loop_halted', totalTokens, summary: 'Circuit breaker halted duplicate tool doom loop!' };
    }
    if (!item.toolName) {
      return { steps, status: 'completed', totalTokens, summary: item.observation };
    }
  }
  return { steps, status: 'completed', totalTokens, summary: 'Completed.' };
}
