import React from 'react';
import { MATERIAL_LIFECYCLES } from '../constants';
import type { MaterialLifecycle } from '../types';
import { CheckCircleIcon } from './icons';

interface MaterialSelectorProps {
  onSelectMaterial: (material: MaterialLifecycle) => void;
  completedMaterials: Set<string>;
}

const MaterialSelector: React.FC<MaterialSelectorProps> = ({ onSelectMaterial, completedMaterials }) => {
  return (
    <div className="p-4 md:p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Chọn một vật liệu để khám phá</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MATERIAL_LIFECYCLES.map((material) => {
          const isCompleted = completedMaterials.has(material.id);
          return (
            <button
              key={material.id}
              onClick={() => onSelectMaterial(material)}
              disabled={isCompleted}
              className={`p-4 rounded-xl border-2 transition-all duration-300 transform ${
                isCompleted
                  ? 'bg-gray-100 border-gray-300 opacity-70 cursor-not-allowed'
                  : 'hover:scale-105 border-gray-200 hover:border-gray-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className={`text-xl font-bold ${material.primaryColor}`}>{material.name}</h3>
                {isCompleted && <CheckCircleIcon className="w-6 h-6 text-green-500" />}
              </div>
              <p className="text-left text-gray-500">{material.objectExample}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MaterialSelector;