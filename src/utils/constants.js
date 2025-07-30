export const WORKFLOW_STEPS = [
  { id: 0, title: 'Input & Upload', color: 'from-blue-500 to-cyan-500' },
  { id: 1, title: 'AI Processing', color: 'from-purple-500 to-pink-500' },
  { id: 2, title: '3D Generation', color: 'from-green-500 to-emerald-500' },
  { id: 3, title: 'Simulation', color: 'from-orange-500 to-red-500' },
  { id: 4, title: 'Visualization', color: 'from-indigo-500 to-purple-500' }
];

export const MODULE_CLUSTERS = [
  { name: 'User Input & Prep', description: 'Image + text processing' },
  { name: 'LLM Reasoning', description: 'Prompt generation with LLM + RAG' },
  { name: '3D Generation', description: 'Step1x-3D multimodal model output' },
  { name: 'Mesh Validation', description: 'Simulation-ready mesh assurance' },
  { name: 'Physics Simulation', description: 'Thermal/stress/magnetic simulation' },
  { name: 'Visualization', description: 'Web-based interactive 3D viewer' },
  { name: 'AI Enhancements', description: 'Agents, RLHF, and design explanation' },
  { name: 'Deployment', description: 'GitHub, frontend, assets' }
];

export const SIMULATION_PARAMETERS = {
  temperature: { min: 45, max: 85, unit: '°C' },
  stress: { min: 20, max: 120, unit: 'MPa' },
  rpm: { min: 800, max: 3000, unit: 'RPM' },
  efficiency: { min: 85, max: 98, unit: '%' }
};

