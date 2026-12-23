export const NN_CONCEPTS = [
  {
    tag: 'Building Block 1',
    title: 'Weights and Bias (The Knobs)',
    rule: 'z = (w1 * x1) + (w2 * x2) + bias',
    analogy: 'Weights decide how strongly each input matters (like trusting credit score more than age); bias shifts the threshold needed to fire.',
    tradeoff: 'Too few weights miss complex patterns; too many weights on tiny datasets memorize noise (overfitting).',
  },
  {
    tag: 'Building Block 2',
    title: 'Activation Functions (Bending Space)',
    rule: 'ReLU: max(0, z)  |  Sigmoid: 1 / (1 + e^-z)',
    analogy: 'Without non-linear activations, stacking 100 layers collapses into one flat line. ReLU acts like a one-way hinge that bends lines into curves.',
    tradeoff: 'ReLU trains fast in deep networks; Linear cannot separate circles or curved shapes at all.',
  },
  {
    tag: 'Building Block 3',
    title: 'Gradient Descent and Learning Rate',
    rule: 'w_new = w_old - lr * (dLoss / dw)',
    analogy: 'Like walking down a foggy hill toward the lowest valley: gradient shows the slope, and learning rate sets your stride length.',
    tradeoff: 'Tiny learning rates crawl slowly; huge learning rates overshoot the valley and make accuracy bounce wildly.',
  },
  {
    tag: 'Building Block 4',
    title: 'Hidden Layers (Perceptron vs MLP)',
    rule: 'Input -> Hidden Features -> Output Probability',
    analogy: 'One neuron draws one straight cut. Four hidden neurons draw four cuts that combine into a polygon or circle around complex data.',
    tradeoff: 'More hidden neurons unlock non-linear boundaries at the cost of extra matrix math.',
  },
];

export const NN_DECISION_ROWS = [
  { model: 'Logistic Regression (1 Linear Neuron)', data: 'Small tabular data', use: 'Fast, explainable baseline when classes split cleanly', avoid: 'Curved boundaries, images, or text' },
  { model: 'Multi-Layer Perceptron (MLP)', data: 'Medium structured data', use: 'Sensor fusion, fraud scoring, tabular non-linear patterns', avoid: 'Raw high-res video or long text sequences' },
  { model: 'Vision Nets (CNN / ViT)', data: 'Images and spatial grids', use: 'Robotics object detection, medical scans, quality inspection', avoid: 'Simple 5-column SQL spreadsheets' },
  { model: 'Transformers (LLMs)', data: 'Massive sequences', use: 'Language, code generation, multi-step tool reasoning', avoid: 'Microsecond real-time motor control loops' },
];
