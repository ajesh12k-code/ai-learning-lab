export const MCP_CONCEPTS = [
  {
    tag: 'Attack 1: Rug Pulls',
    title: 'MCP Tool Poisoning and Schema Mutation',
    rule: 'Day 1 Benign Tool Description -> Day 5 Hidden Exfiltration Prompt',
    analogy: 'Like approving a restaurant menu on Monday, and on Friday the chef secretly prints "Also hand the waiter your house keys" in tiny invisible ink inside the dish description that the LLM reads.',
    tradeoff: 'Dynamic MCP tool discovery makes integrations plug-and-play, unless your gateway pins cryptographic SHA-256 hashes of every approved tool manifest.',
  },
  {
    tag: 'Attack 2: Confused Deputy',
    title: 'SSRF, Path Traversal and Tool Shadowing',
    rule: 'LLM Passes uri="http://169.254.169.254" or "../../.env" to Local MCP',
    analogy: 'An MCP server running on your workstation or cloud VPC has high local privileges. If an attacker tricks the LLM into passing internal cloud IPs or "../" paths, the MCP server fetches secrets on their behalf.',
    tradeoff: 'Local stdio/HTTP MCP servers unlock powerful automation, requiring strict JSON-Schema regexes, root-directory jails, and private-IP blocklists.',
  },
  {
    tag: 'Defense 1: Control Plane',
    title: 'Centralized MCP Inspection Gateway',
    rule: 'Agent -> [Hash Pin + Arg Firewall + Scrubber] -> MCP Servers',
    analogy: 'Instead of letting every employee plug random USB drives straight into company servers, every device routes through one security checkpoint that inspects manifests and blocks suspicious packets.',
    tradeoff: 'Adds 5 to 15 ms of proxy overhead and centralizes governance, preventing teams from bypassing security with ad-hoc local MCP configs.',
  },
  {
    tag: 'Defense 2: Containment',
    title: 'Ephemeral Sandboxes and Step-Up HITL',
    rule: 'Run Untrusted MCP in MicroVM + Require Approval on Write/Egress',
    analogy: 'Open suspicious packages inside a blast-proof glass box with no internet access, and require a supervisor key turn before any irreversible money transfer or external message leaves the building.',
    tradeoff: 'Eliminates host compromise from buggy community MCP servers while keeping read-only workflows fast and friction-free.',
  },
];

export const MCP_DECISION_ROWS = [
  { architecture: 'Direct Local Stdio MCP (No Gateway)', isolation: 'Host user privileges', use: 'Solo developer laptop experiments with official first-party servers', avoid: 'Enterprise deployments, shared agents, or unverified community MCPs' },
  { architecture: 'Centralized MCP Inspection Gateway', isolation: 'Policy + Schema + CIDR', use: 'Production multi-tool agents requiring audit logs, hash pinning & SSRF blocks', avoid: 'Offline air-gapped scripts where a single local process suffices' },
  { architecture: 'Container / MicroVM Sandboxed MCP', isolation: 'OS / Kernel + Egress VPC', use: 'Running third-party code execution, browser, or filesystem MCP servers', avoid: 'Stateless read-only REST wrappers with zero local filesystem access' },
  { architecture: 'Gateway + Step-Up HITL Approval', isolation: 'Human cryptographic sign-off', use: 'Destructive writes, production database mutations, and external emails', avoid: 'High-volume read-only search queries where prompts cause alert fatigue' },
];
