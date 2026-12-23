export const SUPPLY_CHAIN_CONCEPTS = [
  {
    tag: 'Threat 1: Deserialization RCE',
    title: 'Why Python Pickle Files Are Dangerous',
    rule: 'torch.load("model.bin") executes embedded __reduce__ bytecode',
    analogy: 'Opening a legacy .bin or .ckpt model file is like opening an email attachment that runs a hidden macro script on your computer before showing you the spreadsheet.',
    tradeoff: 'Pickle can serialize arbitrary Python objects easily, which is precisely why attackers hide reverse shells inside shared model checkpoints.',
  },
  {
    tag: 'Defense 1: Safe Format',
    title: 'Safetensors Zero-Copy Format',
    rule: 'JSON Header (Shapes + Offsets) + Raw Contiguous Tensor Bytes',
    analogy: 'Like a plain PDF or PNG image instead of an executable .exe program—safetensors stores purely numbers and shapes, making code execution during loading impossible.',
    tradeoff: 'Loads faster via memory-mapping and eliminates deserialization RCE, though very old repositories may still publish legacy .bin weights.',
  },
  {
    tag: 'Defense 2: Provenance',
    title: 'SHA-256 Hashes and Model Signing',
    rule: 'sha256sum(downloaded_file) == Signed_Release_Manifest',
    analogy: 'Like checking the tamper-evident wax seal and serial number on a medicine bottle—if even one bit of a 15 GB model was altered on a mirror, the hash changes completely.',
    tradeoff: 'Guarantees exact bit-for-bit integrity from vendor to production, requiring teams to pin commit hashes rather than floating "main" branches.',
  },
  {
    tag: 'Threat 2: Neural Trojans',
    title: 'Sleeper Backdoors in Model Weights',
    rule: 'Secret Trigger Phrase -> Forced Malicious Output or Jailbreak',
    analogy: 'Even inside a valid safetensors file, a malicious fine-tune can hide a secret password that makes a code-review model approve vulnerable code whenever a specific comment appears.',
    tradeoff: 'Static weight scanners (like Picklescan and ModelScan) catch known signatures and spectral anomalies, though novel backdoors also require behavioral red-teaming (Ch 19).',
  },
];

export const SUPPLY_DECISION_ROWS = [
  { control: 'Enforce Safetensors Only (Ban .bin/.pkl)', overhead: 'Zero runtime cost', use: 'Every production ML/LLM pipeline pulling open-source weights', avoid: 'Never skip—if a legacy model only has .bin, convert it in an isolated sandbox first' },
  { control: 'Pin Commit SHA + Verify SHA-256 Digest', overhead: '1 to 3 sec in CI/CD', use: 'All production deployments, regulated industries, and reproducible builds', avoid: 'Quick local throwaway experiments on isolated laptops' },
  { control: 'Static Artifact Scanner (ModelScan / Picklescan)', overhead: '2 to 10 sec in CI/CD', use: 'Automated PR gates before caching models into internal artifact registries', avoid: 'Never skip when ingesting community LoRAs or third-party fine-tunes' },
  { control: 'Behavioral Red-Team Probe (Ch 19)', overhead: 'Minutes in staging', use: 'High-stakes autonomous agents using fine-tuned open-weights models', avoid: 'Unmodified base models already verified by internal security' },
];
