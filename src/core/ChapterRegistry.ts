import { ChapterModule } from './types';
import { OverviewChapter } from '../chapters/ch00-overview';
import { SearchAlgorithmsChapter } from '../chapters/ch01-search-algorithms';
import { NeuralNetworksChapter } from '../chapters/ch02-neural-networks';
import { HowLlmsWorkChapter } from '../chapters/ch03-how-llms-work';
import { ContextKvCacheChapter } from '../chapters/ch04-context-kv-cache';
import { VisionKinematicsChapter } from '../chapters/ch05-vision-kinematics';
import { RlSimToRealChapter } from '../chapters/ch06-rl-sim-to-real';
import { BareAgentLoopChapter } from '../chapters/ch07-bare-agent-loop';
import { CompactionSubagentsChapter } from '../chapters/ch08-compaction-subagents';
import { ForwardDeployedEngChapter } from '../chapters/ch09-forward-deployed-eng';
import { PiiUnmaskingProxyChapter } from '../chapters/ch10-pii-unmasking-proxy';
import { RowLevelSecureRagChapter } from '../chapters/ch11-row-level-secure-rag';
import { EphemeralAuthBrokerChapter } from '../chapters/ch12-ephemeral-auth-broker';
import { SupplyChainScannerChapter } from '../chapters/ch13-supply-chain-scanner';
import { CrescendoPromptInjectionChapter } from '../chapters/ch14-crescendo-prompt-injection';
import { McpInspectionGatewayChapter } from '../chapters/ch15-mcp-inspection-gateway';
import { MultiAgentIsolationChapter } from '../chapters/ch16-multi-agent-isolation';
import { CicdEvalHarnessChapter } from '../chapters/ch17-cicd-eval-harness';
import { AutomatedRedTeamingChapter } from '../chapters/ch18-automated-red-teaming';
import { RuntimeObservabilityChapter } from '../chapters/ch19-runtime-observability-killswitch';
import { EuAiActGovernanceChapter } from '../chapters/ch20-eu-ai-act-governance';

export const CHAPTERS: ChapterModule[] = [
  { id: 'overview', number: '00', part: 'Start Here', title: 'Curriculum & Architecture', subtitle: 'How this modular lab works', component: OverviewChapter },
  { id: 'search-algorithms', number: '01', part: 'Part I: Foundations', title: 'Search Algorithms & Planning', subtitle: 'BFS, DFS, Greedy & A* pathfinding', component: SearchAlgorithmsChapter },
  { id: 'neural-networks', number: '02', part: 'Part I: Foundations', title: 'Neural Networks & Learning', subtitle: 'Weights, ReLU, gradient descent', component: NeuralNetworksChapter },
  { id: 'how-llms-work', number: '03', part: 'Part I: Foundations', title: 'How LLMs Actually Work', subtitle: 'Tokens, attention, temperature', component: HowLlmsWorkChapter },
  { id: 'context-kv-cache', number: '04', part: 'Part I: Foundations', title: 'Context, Memory & KV Cache', subtitle: 'Token budgets, VRAM & recall curves', component: ContextKvCacheChapter },
  { id: 'vision-kinematics', number: '05', part: 'Part II: Robotics', title: 'Vision & Robot Kinematics', subtitle: 'Object detection, FK & IK arm control', component: VisionKinematicsChapter },
  { id: 'rl-sim-to-real', number: '06', part: 'Part II: Robotics', title: 'RL & Sim-to-Real Transfer', subtitle: 'Reward shaping, noise & safety shields', component: RlSimToRealChapter },
  { id: 'bare-agent-loop', number: '07', part: 'Part III: Harnesses', title: 'The Bare Agent Loop & Tools', subtitle: '50-line loop, JSON tools & guardrails', component: BareAgentLoopChapter },
  { id: 'compaction-subagents', number: '08', part: 'Part III: Harnesses', title: 'Compaction & Subagent Teams', subtitle: 'Pruning, checkpoints & delegation', component: CompactionSubagentsChapter },
  { id: 'forward-deployed-eng', number: '09', part: 'Part III: Harnesses', title: 'Forward Deployed Engineering', subtitle: 'Legacy adapters, fallbacks & RBAC', component: ForwardDeployedEngChapter },
  { id: 'pii-unmasking-proxy', number: '10', part: 'Part IV: Security', title: 'PII Unmasking Proxy', subtitle: 'Deterministic UUID vault & audit log', component: PiiUnmaskingProxyChapter },
  { id: 'row-level-secure-rag', number: '11', part: 'Part IV: Security', title: 'Row-Level Secure RAG', subtitle: 'Pre-retrieval index RBAC & isolation', component: RowLevelSecureRagChapter },
  { id: 'ephemeral-auth-broker', number: '12', part: 'Part IV: Security', title: 'Ephemeral Agent Auth Broker', subtitle: '5-min scoped JWTs & blast containment', component: EphemeralAuthBrokerChapter },
  { id: 'supply-chain-scanner', number: '13', part: 'Part IV: Security', title: 'Model Weight Scanner', subtitle: 'Safetensors, SHA-256 & trojan gate', component: SupplyChainScannerChapter },
  { id: 'crescendo-prompt-injection', number: '14', part: 'Part V: Guardrails', title: 'Crescendo & Prompt Injection', subtitle: 'Multi-turn drift & data delimiters', component: CrescendoPromptInjectionChapter },
  { id: 'mcp-inspection-gateway', number: '15', part: 'Part V: Guardrails', title: 'MCP Inspection Gateway', subtitle: 'Tool hash pinning & SSRF firewall', component: McpInspectionGatewayChapter },
  { id: 'multi-agent-isolation', number: '16', part: 'Part V: Guardrails', title: 'Multi-Agent Isolation Pipeline', subtitle: 'Quarantined researcher & schema airlock', component: MultiAgentIsolationChapter },
  { id: 'cicd-eval-harness', number: '17', part: 'Part VI: Eval & Governance', title: 'CI/CD Eval & LLM-as-a-Judge', subtitle: 'Golden datasets, judge bias & gates', component: CicdEvalHarnessChapter },
  { id: 'automated-red-teaming', number: '18', part: 'Part VI: Eval & Governance', title: 'Automated Red-Teaming', subtitle: 'Obfuscation & evolutionary PAIR loops', component: AutomatedRedTeamingChapter },
  { id: 'runtime-observability', number: '19', part: 'Part VI: Eval & Governance', title: 'Runtime Telemetry & Kill-Switch', subtitle: 'OTel GenAI spans, drift & revocation', component: RuntimeObservabilityChapter },
  { id: 'eu-ai-act-governance', number: '20', part: 'Part VI: Eval & Governance', title: 'EU AI Act & Model Cards', subtitle: 'Annex IV, CE conformity & governance', component: EuAiActGovernanceChapter },
];
