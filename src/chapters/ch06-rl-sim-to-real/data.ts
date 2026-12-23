export const RL_CONCEPTS = [
  {
    tag: 'Core Loop',
    title: 'Reinforcement Learning (Trial and Reward)',
    rule: 'State -> Policy Action -> Environment Reward -> Update Policy',
    analogy: 'Like training a dog with treats: nobody writes motor equations—the robot tries thousands of moves and reinforces habits that earn high scores.',
    tradeoff: 'Discovers superhuman agility in complex physics, but requires millions of simulated attempts before acting safely.',
  },
  {
    tag: 'Alignment Trap',
    title: 'Reward Shaping and Reward Hacking',
    rule: 'Total Return = Goal Bonus - Step Cost - Collision Penalty',
    analogy: 'If you give a robot +100 for reaching the kitchen and only -5 for bumping a glass table, it will smash straight through the table to get there faster!',
    tradeoff: 'Poorly balanced rewards cause dangerous shortcuts; overly harsh penalties freeze the robot in fear.',
  },
  {
    tag: 'Reality Gap',
    title: 'The Sim-to-Real Gap',
    rule: 'Sim Physics != Real Motor Friction + Sensor Noise + Wind',
    analogy: 'A pilot trained only on sunny, windless flight simulators struggles in real turbulence. Clean simulators hide real-world wear, lag, and glare.',
    tradeoff: 'Training directly on real robots breaks hardware; training only in clean simulation fails on deployment day.',
  },
  {
    tag: 'Transfer Bridge',
    title: 'Domain Randomization and Safety Shields',
    rule: 'Train Across Randomized Noise + Enforce Hard Kinematic Bounds',
    analogy: 'By shaking up gravity, friction, wind, and camera noise every episode in simulation, the robot learns robust margins—backed by a hardware safety fence.',
    tradeoff: 'Slightly more conservative trajectories in exchange for reliable, crash-free deployment in the real world.',
  },
];

export const RL_DECISION_ROWS = [
  { approach: 'Classical PID + A* / IK', training: 'Zero training', use: 'Structured factories with exact CAD maps and known payloads', avoid: 'Deformable objects, slippery terrain, or unmodeled gusts' },
  { approach: 'Sim-to-Real RL (PPO / SAC)', training: 'Hours in MuJoCo / Isaac', use: 'Legged walking, dexterous grasping, orchard/field navigation', avoid: 'Tasks where accurate physics simulation cannot be built' },
  { approach: 'Imitation Learning (Behavior Cloning)', training: 'Human teleoperation demos', use: 'Fine manipulation tasks hard to specify with math rewards', avoid: 'Edge cases never demonstrated by the human operator' },
  { approach: 'Safe RL (Policy + Deterministic Shield)', training: 'Sim RL + runtime filter', use: 'Human-adjacent cobots and expensive field hardware', avoid: 'Purely virtual games where collisions have zero cost' },
];
