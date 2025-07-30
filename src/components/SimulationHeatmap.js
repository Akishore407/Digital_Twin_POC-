import React from 'react';
import { Thermometer, Zap, Activity } from 'lucide-react';

const SimulationHeatmap = () => {
  return (
    <div className="relative w-full h-64 bg-black rounded-lg overflow-hidden">
      {/* Heatmap Background */}
      <div className="absolute inset-0">
        {/* Temperature gradient zones */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-600 to-red-600 opacity-40 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-20 bg-gradient-to-r from-yellow-500 to-red-500 opacity-60 rounded-lg animate-pulse-slow"></div>
        <div className="absolute top-3 right-3 w-16 h-16 bg-gradient-to-r from-red-500 to-red-700 opacity-80 rounded-full animate-pulse"></div>
        <div className="absolute bottom-3 left-3 w-20 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-60 rounded"></div>
      </div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-16 grid-rows-12 h-full">
          {Array.from({ length: 192 }).map((_, i) => (
            <div key={i} className="border border-gray-600 border-opacity-30"></div>
          ))}
        </div>
      </div>
      
      {/* Simulation Data Points */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Hot spots */}
          <div className="absolute -top-8 left-4 w-3 h-3 bg-red-400 rounded-full animate-ping"></div>
          <div className="absolute top-2 -right-6 w-2 h-2 bg-yellow-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute -bottom-4 -left-2 w-4 h-4 bg-orange-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          
          {/* Central info display */}
          <div className="text-white text-center bg-black/70 rounded-lg p-4 border border-white/20">
            <div className="flex items-center justify-center space-x-6">
              <div className="text-center">
                <Thermometer className="w-6 h-6 mx-auto mb-1 text-red-400" />
                <div className="text-lg font-bold">85°C</div>
                <div className="text-xs opacity-75">Peak Temp</div>
              </div>
              <div className="text-center">
                <Activity className="w-6 h-6 mx-auto mb-1 text-orange-400" />
                <div className="text-lg font-bold">78 MPa</div>
                <div className="text-xs opacity-75">Max Stress</div>
              </div>
              <div className="text-center">
                <Zap className="w-6 h-6 mx-auto mb-1 text-blue-400" />
                <div className="text-lg font-bold">92%</div>
                <div className="text-xs opacity-75">Efficiency</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Temperature Scale */}
      <div className="absolute right-2 top-2 bottom-2 w-4 bg-gradient-to-t from-blue-500 via-yellow-500 to-red-500 rounded">
        <div className="absolute -right-8 top-0 text-xs text-gray-300">85°C</div>
        <div className="absolute -right-8 top-1/2 text-xs text-gray-300">60°C</div>
        <div className="absolute -right-8 bottom-0 text-xs text-gray-300">35°C</div>
      </div>
      
      {/* Simulation Status */}
      <div className="absolute top-2 left-2 text-xs text-gray-300 bg-black/70 rounded px-2 py-1">
        OpenFOAM Thermal Analysis
      </div>
      <div className="absolute bottom-2 right-2 text-xs text-gray-300 bg-black/70 rounded px-2 py-1">
        Converged: 847 iterations
      </div>
    </div>
  );
};

export default SimulationHeatmap;