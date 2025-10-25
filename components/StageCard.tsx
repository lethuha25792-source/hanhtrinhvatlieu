
import type React from 'react';
import type { Stage } from '../types';

interface StageCardProps {
  stage: Stage;
  isLast?: boolean;
}

const StageCard: React.FC<StageCardProps> = ({ stage, isLast }) => {
  const { title, description, icon: Icon, environmentalImpact, colorClass } = stage;

  return (
    <div className={`flex items-center group`}>
        <div className={`relative flex flex-col items-center p-6 rounded-2xl shadow-lg w-64 h-80 transition-transform duration-300 transform group-hover:scale-105 ${colorClass}`}>
            <div className="flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-md -mt-12 border-4 border-white">
                <Icon className="w-10 h-10 text-gray-700" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-gray-800 text-center">{title}</h3>
            <p className="mt-2 text-sm text-gray-600 text-center flex-grow">{description}</p>
            {environmentalImpact && (
                <div className="mt-4 p-2 bg-red-50 text-red-700 rounded-lg text-xs font-semibold w-full text-center">
                    Tác động: {environmentalImpact}
                </div>
            )}
        </div>
    </div>
  );
};

export default StageCard;
