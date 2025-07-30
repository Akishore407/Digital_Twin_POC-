import React, { useState, useRef, useEffect } from 'react';
import { Upload, Play, Zap, Settings, Eye, BarChart3, Brain, Cpu, Wrench, Camera, FileText, Download, Layers, Activity, Thermometer, Gauge, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import MockMotor3D from './MockMotor3D';
import SimulationHeatmap from './SimulationHeatmap';
import { WORKFLOW_STEPS, MODULE_CLUSTERS, SIMULATION_PARAMETERS } from '../utils/constants';

const DigitalTwinMotorPOC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [designText, setDesignText] = useState('');
  const [simulationData, setSimulationData] = useState({
    temperature: 65,
    stress: 78,
    rpm: 1500,
    efficiency: 92
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [processingLogs, setProcessingLogs] = useState([]);
  const fileInputRef = useRef(null);

  const steps = [
    { id: 0, title: 'Input & Upload', icon: Upload, color: 'from-blue-500 to-cyan-500' },
    { id: 1, title: 'AI Processing', icon: Brain, color: 'from-purple-500 to-pink-500' },
    { id: 2, title: '3D Generation', icon: Layers, color: 'from-green-500 to-emerald-500' },
    { id: 3, title: 'Simulation', icon: Activity, color: 'from-orange-500 to-red-500' },
    { id: 4, title: 'Visualization', icon: Eye, color: 'from-indigo-500 to-purple-500' }
  ];

  const [moduleData, setModuleData] = useState([
    { name: 'User Input & Prep', status: 'complete', progress: 100, icon: Upload },
    { name: 'LLM Reasoning', status: 'idle', progress: 0, icon: Brain },
    { name: '3D Generation', status: 'idle', progress: 0, icon: Layers },
    { name: 'Mesh Validation', status: 'idle', progress: 0, icon: Wrench },
    { name: 'Physics Simulation', status: 'idle', progress: 0, icon: Activity },
    { name: 'Visualization', status: 'idle', progress: 0, icon: Eye }
  ]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setUploadedImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const addProcessingLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setProcessingLogs(prev => [...prev, { message, type, timestamp }]);
  };

  const updateModuleStatus = (index, status, progress) => {
    setModuleData(prev => prev.map((module, i) => 
      i === index ? { ...module, status, progress } : module
    ));
  };

  const startProcessing = () => {
    if (!uploadedImage || !designText) return;
    
    setIsProcessing(true);
    setCurrentStep(1);
    setProcessingLogs([]);
    
    // Reset all modules except the first one
    setModuleData(prev => prev.map((module, i) => 
      i === 0 ? module : { ...module, status: 'idle', progress: 0 }
    ));

    // Simulate processing pipeline
    addProcessingLog('Starting AI-powered digital twin generation...', 'info');
    
    // Step 1: LLM Processing
    setTimeout(() => {
      updateModuleStatus(1, 'processing', 25);
      addProcessingLog('Initializing LLM reasoning engine...', 'info');
    }, 500);

    setTimeout(() => {
      updateModuleStatus(1, 'processing', 75);
      addProcessingLog('RAG system loading motor specifications...', 'info');
      setCurrentStep(2);
    }, 2000);

    setTimeout(() => {
      updateModuleStatus(1, 'complete', 100);
      updateModuleStatus(2, 'processing', 30);
      addProcessingLog('Step1x-3D model generation started...', 'info');
    }, 3000);

    // Step 2: 3D Generation
    setTimeout(() => {
      updateModuleStatus(2, 'processing', 70);
      addProcessingLog('Generating textured mesh from multimodal input...', 'info');
      setCurrentStep(3);
    }, 4500);

    setTimeout(() => {
      updateModuleStatus(2, 'complete', 100);
      updateModuleStatus(3, 'processing', 50);
      addProcessingLog('Validating mesh topology...', 'success');
    }, 6000);

    // Step 3: Simulation
    setTimeout(() => {
      updateModuleStatus(3, 'complete', 100);
      updateModuleStatus(4, 'processing', 40);
      addProcessingLog('Configuring OpenFOAM simulation parameters...', 'info');
    }, 7000);

    setTimeout(() => {
      updateModuleStatus(4, 'processing', 80);
      addProcessingLog('Running thermal and stress analysis...', 'info');
      setCurrentStep(4);
    }, 8500);

    setTimeout(() => {
      updateModuleStatus(4, 'complete', 100);
      updateModuleStatus(5, 'complete', 100);
      addProcessingLog('Digital twin generation completed successfully!', 'success');
      setIsProcessing(false);
      
      // Update simulation data with realistic values
      setSimulationData({
        temperature: 67,
        stress: 82,
        rpm: 1480,
        efficiency: 91.5
      });
    }, 10000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'complete': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'processing': return <Clock className="w-4 h-4 text-blue-400 animate-spin" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      default: return <div className="w-4 h-4 rounded-full bg-gray-600"></div>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center glow">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">Digital Twin Generator</h1>
                <p className="text-sm text-gray-400">AI-Powered Electric Motor Simulation</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="px-4 py-2 glass-effect rounded-lg hover:bg-white/20 transition-colors">
                <Settings className="w-4 h-4" />
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep >= step.id;
            const isCurrent = currentStep === step.id;
            
            return (
              <div key={step.id} className="flex items-center flex-shrink-0">
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-500 ${
                  isActive 
                    ? `bg-gradient-to-r ${step.color} shadow-lg scale-110 glow` 
                    : 'bg-gray-700'
                }`}>
                  <Icon className={`w-6 h-6 ${isCurrent && isProcessing ? 'animate-pulse' : ''}`} />
                  {isCurrent && isProcessing && (
                    <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-spin border-t-white"></div>
                  )}
                </div>
                <div className="ml-3 min-w-0">
                  <div className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {step.title}
                  </div>
                  <div className="text-xs text-gray-500">
                    {isActive ? 'Complete' : 'Pending'}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 transition-colors duration-500 ${
                    currentStep > step.id ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-700'
                  }`}></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                Input & Configuration
              </h3>
              
              {/* Image Upload */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Motor Image</label>
                <div 
                  className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploadedImage ? (
                    <img src={uploadedImage} alt="Uploaded motor" className="w-full h-32 object-cover rounded" />
                  ) : (
                    <div>
                      <Camera className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-400">Click to upload motor image</p>
                    </div>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* Text Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Design Modifications</label>
                <textarea
                  value={designText}
                  onChange={(e) => setDesignText(e.target.value)}
                  placeholder="e.g., 'Add cooling fins to the motor housing and optimize for thermal efficiency'"
                  className="w-full h-24 bg-black/20 border border-gray-600 rounded-lg px-3 py-2 text-sm resize-none focus:border-blue-500 focus:outline-none"
                />
              </div>

              {/* Start Button */}
              <button
                onClick={startProcessing}
                disabled={!uploadedImage || !designText || isProcessing}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Generate Digital Twin
                  </>
                )}
              </button>
            </div>

            {/* Module Status */}
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Cpu className="w-5 h-5 mr-2" />
                Module Status
              </h3>
              <div className="space-y-3">
                {moduleData.map((module, index) => {
                  const Icon = module.icon;
                  return (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Icon className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="text-sm">{module.name}</span>
                        <div className="ml-2">
                          {getStatusIcon(module.status)}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-1 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-500 ${
                              module.status === 'complete' ? 'bg-green-500' :
                              module.status === 'processing' ? 'bg-blue-500' : 'bg-gray-600'
                            }`}
                            style={{ width: `${module.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-400 w-8">{module.progress}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Processing Logs */}
            {processingLogs.length > 0 && (
              <div className="glass-effect rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Processing Logs
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {processingLogs.map((log, index) => (
                    <div key={index} className="flex items-start space-x-2 text-xs">
                      <span className="text-gray-500 font-mono">{log.timestamp}</span>
                      <span className={`${
                        log.type === 'success' ? 'text-green-400' :
                        log.type === 'error' ? 'text-red-400' : 'text-gray-300'
                      }`}>
                        {log.message}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Visualization Panel */}
          <div className="lg:col-span-2">
            <div className="glass-effect rounded-xl p-6">
              {/* Tabs */}
              <div className="flex space-x-1 mb-6 bg-black/20 rounded-lg p-1">
                {[
                  { id: 'overview', label: 'Overview', icon: Eye },
                  { id: '3d-model', label: '3D Model', icon: Layers },
                  { id: 'simulation', label: 'Simulation', icon: Activity },
                  { id: 'analytics', label: 'Analytics', icon: BarChart3 }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors flex items-center justify-center ${
                        activeTab === tab.id 
                          ? 'bg-blue-600 text-white' 
                          : 'text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-1" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="min-h-96">
                {activeTab === 'overview' && (
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold mb-3">System Architecture</h4>
                      <div className="space-y-3">
                        <div className="bg-black/20 rounded-lg p-3">
                          <div className="flex items-center mb-2">
                            <Brain className="w-4 h-4 mr-2 text-purple-400" />
                            <span className="text-sm font-medium">AI Processing Layer</span>
                          </div>
                          <p className="text-xs text-gray-400">GPT-4, RAG, Step1x-3D integration</p>
                        </div>
                        <div className="bg-black/20 rounded-lg p-3">
                          <div className="flex items-center mb-2">
                            <Activity className="w-4 h-4 mr-2 text-green-400" />
                            <span className="text-sm font-medium">Simulation Engine</span>
                          </div>
                          <p className="text-xs text-gray-400">OpenFOAM thermal/stress analysis</p>
                        </div>
                        <div className="bg-black/20 rounded-lg p-3">
                          <div className="flex items-center mb-2">
                            <Eye className="w-4 h-4 mr-2 text-blue-400" />
                            <span className="text-sm font-medium">Visualization</span>
                          </div>
                          <p className="text-xs text-gray-400">WebGL, Three.js interactive viewer</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-3">Current Status</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                          <span className="text-sm">Processing Pipeline</span>
                          <span className={`text-sm font-medium ${isProcessing ? 'text-green-400' : 'text-gray-400'}`}>
                            {isProcessing ? 'Active' : 'Ready'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                          <span className="text-sm">AI Models</span>
                          <span className="text-blue-400 text-sm font-medium">Loaded</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                          <span className="text-sm">Simulation Engine</span>
                          <span className="text-yellow-400 text-sm font-medium">Standby</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === '3d-model' && (
                  <div>
                    <h4 className="text-lg font-semibold mb-4">3D Model Generation</h4>
                    <MockMotor3D />
                    <div className="mt-4 grid grid-cols-3 gap-4">
                      <div className="bg-black/20 rounded-lg p-3 text-center">
                        <Layers className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                        <div className="text-sm font-medium">Mesh Quality</div>
                        <div className="text-xs text-gray-400">97% Valid</div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-3 text-center">
                        <Wrench className="w-6 h-6 mx-auto mb-2 text-green-400" />
                        <div className="text-sm font-medium">Simulation Ready</div>
                        <div className="text-xs text-gray-400">Verified</div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-3 text-center">
                        <FileText className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                        <div className="text-sm font-medium">Export Formats</div>
                        <div className="text-xs text-gray-400">OBJ, STL, GLB</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'simulation' && (
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Physics Simulation</h4>
                    <SimulationHeatmap />
                    <div className="mt-4 grid grid-cols-4 gap-4">
                      <div className="bg-black/20 rounded-lg p-3 text-center">
                        <Thermometer className="w-6 h-6 mx-auto mb-2 text-red-400" />
                        <div className="text-lg font-bold">{simulationData.temperature}°C</div>
                        <div className="text-xs text-gray-400">Temperature</div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-3 text-center">
                        <Activity className="w-6 h-6 mx-auto mb-2 text-orange-400" />
                        <div className="text-lg font-bold">{simulationData.stress} MPa</div>
                        <div className="text-xs text-gray-400">Stress</div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-3 text-center">
                        <Gauge className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                        <div className="text-lg font-bold">{simulationData.rpm} RPM</div>
                        <div className="text-xs text-gray-400">Speed</div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-3 text-center">
                        <Zap className="w-6 h-6 mx-auto mb-2 text-green-400" />
                        <div className="text-lg font-bold">{simulationData.efficiency}%</div>
                        <div className="text-xs text-gray-400">Efficiency</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Performance Analytics</h4>
                    <div className="space-y-4">
                      <div className="bg-black/20 rounded-lg p-4">
                        <h5 className="font-medium mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-blue-400" />
                          Design Optimization Insights
                        </h5>
                        <p className="text-sm text-gray-300 mb-3">
                          AI Analysis: The added cooling fins reduce operating temperature by 12°C while 
                          maintaining 92% efficiency at rated load.
                        </p>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Thermal Performance</span>
                            <span className="text-green-400">+18% improvement</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Material Stress</span>
                            <span className="text-blue-400">Within limits</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Power Efficiency</span>
                            <span className="text-green-400">92% (optimal)</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-4">
                        <h5 className="font-medium mb-2">AI Recommendations</h5>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li>• Consider copper fin material for enhanced heat dissipation</li>
                          <li>• Optimize fin spacing for maximum airflow</li>
                          <li>• Monitor bearing temperatures during extended operation</li>
                          <li>• Implement active cooling for high-load scenarios</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-6 glass-effect rounded-full px-6 py-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-300">System Online</span>
            </div>
            <div className="w-px h-4 bg-gray-600"></div>
            <div className="text-sm text-gray-400">
              Powered by GPT-4, Step1x-3D, OpenFOAM
            </div>
            <div className="w-px h-4 bg-gray-600"></div>
            <div className="text-sm text-gray-400">
              Next.js • React • Three.js
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalTwinMotorPOC;