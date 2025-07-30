import React from 'react';

const MockMotor3D = () => {
  return (
    <div className="relative w-full h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-8 grid-rows-8 h-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="border border-gray-600"></div>
          ))}
        </div>
      </div>
      
      {/* 3D Motor Representation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Motor Housing */}
          <div className="w-40 h-24 bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg shadow-2xl transform rotate-3 animate-float">
            {/* Cooling Fins */}
            <div className="absolute -top-2 left-2 w-36 h-2 bg-gray-500 rounded opacity-80"></div>
            <div className="absolute -top-4 left-2 w-36 h-2 bg-gray-500 rounded opacity-60"></div>
            <div className="absolute -bottom-2 left-2 w-36 h-2 bg-gray-500 rounded opacity-80"></div>
            <div className="absolute -bottom-4 left-2 w-36 h-2 bg-gray-500 rounded opacity-60"></div>
            
            {/* Status Indicators */}
            <div className="absolute top-2 left-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full animate-pulse shadow-lg"></div>
            <div className="absolute top-2 right-2 w-4 h-4 bg-gradient-to-r from-green-400 to-green-500 rounded-full shadow-lg"></div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-gradient-to-r from-blue-400 to-blue-500 rounded shadow-lg"></div>
            
            {/* Ventilation Grilles */}
            <div className="absolute top-1/2 left-4 transform -translate-y-1/2 space-y-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-6 h-0.5 bg-gray-400 rounded"></div>
              ))}
            </div>
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2 space-y-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-6 h-0.5 bg-gray-400 rounded"></div>
              ))}
            </div>
          </div>
          
          {/* Rotor/Shaft */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-r from-amber-600 to-orange-700 rounded-full animate-spin-slow shadow-xl">
            <div className="absolute inset-3 bg-gray-800 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
            
            {/* Rotor Poles */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-4 bg-copper-500"
                style={{
                  top: '10px',
                  left: '50%',
                  transformOrigin: '50% 30px',
                  transform: `translateX(-50%) rotate(${i * 45}deg)`
                }}
              ></div>
            ))}
          </div>
          
          {/* Electrical Connections */}
          <div className="absolute -right-6 top-1/2 transform -translate-y-1/2">
            <div className="w-8 h-3 bg-gray-600 rounded-r"></div>
            <div className="w-6 h-1 bg-red-500 mt-1"></div>
            <div className="w-6 h-1 bg-blue-500 mt-1"></div>
            <div className="w-6 h-1 bg-green-500 mt-1"></div>
          </div>
        </div>
      </div>
      
      {/* Info Overlay */}
      <div className="absolute top-2 left-2 text-xs text-gray-400 bg-black/50 rounded px-2 py-1">
        3D Model Preview
      </div>
      <div className="absolute bottom-2 right-2 text-xs text-gray-400 bg-black/50 rounded px-2 py-1">
        Step1x-3D Generated
      </div>
      
      {/* Mesh Info */}
      <div className="absolute bottom-2 left-2 text-xs text-gray-400 bg-black/50 rounded px-2 py-1">
        Vertices: 12,847 | Faces: 8,924
      </div>
    </div>
  );
};

export default MockMotor3D;
