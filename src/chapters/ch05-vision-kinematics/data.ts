export const ROBOTICS_CONCEPTS = [
  {
    tag: 'Perception',
    title: 'Computer Vision and Confidence Thresholds',
    rule: 'Detect Object if Model Confidence >= Threshold',
    analogy: 'A camera sees millions of colored pixels. An object detector draws bounding boxes around likely targets and scores its certainty from 0% to 100%.',
    tradeoff: 'Low thresholds cause false alarms (grabbing shadows); high thresholds miss real targets under glare or fog.',
  },
  {
    tag: 'Joints to Hand',
    title: 'Forward Kinematics (FK)',
    rule: 'x = L1*cos(θ1) + L2*cos(θ1 + θ2)',
    analogy: 'Like knowing your exact shoulder and elbow bend angles and using trigonometry to calculate where your fingertips are in space.',
    tradeoff: 'Fast, exact, and has only one unique answer—great for simulators and collision checking, but cannot plan backward from a target.',
  },
  {
    tag: 'Target to Joints',
    title: 'Inverse Kinematics (IK)',
    rule: '(Target X, Y) -> Solve for (θ1, θ2)',
    analogy: 'When you reach for a coffee mug, your brain picks the mug location first and automatically bends your shoulder and elbow to meet it.',
    tradeoff: 'Essential for pick-and-place, but can have multiple solutions (Elbow-Up vs Elbow-Down) or fail if the target is out of reach.',
  },
  {
    tag: 'Physical Limits',
    title: 'Reach Envelope and Singularities',
    rule: '|L1 - L2| <= Distance <= L1 + L2',
    analogy: 'A robot arm has a donut-shaped reach zone. When stretched completely straight, the elbow locks up (a singularity) and loses smooth control.',
    tradeoff: 'Safety controllers must block out-of-reach targets and slow down near singularities to protect motors and nearby humans.',
  },
];

export const KINEMATICS_DECISION_ROWS = [
  { method: 'Analytical Inverse Kinematics', speed: 'Microseconds', use: '2-to-6 DOF arms with standard geometry needing fast deterministic moves', avoid: 'Complex 12+ DOF humanoids with arbitrary joint obstacles' },
  { method: 'Numerical / Jacobian IK', speed: '1 to 5 ms', use: 'Redundant arms avoiding obstacles while keeping camera pointed at target', avoid: 'Hard real-time microsecond loops without fallback solvers' },
  { method: 'Visual Servoing (Camera-in-Hand)', speed: '15 to 30 ms', use: 'Swaying fruit harvesting or moving conveyor belts where targets shift', avoid: 'Dark, occluded, or reflective environments where vision drops out' },
  { method: 'End-to-End Vision-Language-Action', speed: '50 to 200 ms', use: 'General-purpose tasks like folding laundry or sorting novel objects', avoid: 'Safety-critical rail limits without deterministic kinematic gating' },
];
