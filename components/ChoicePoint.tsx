
import React from 'react';
import { LandfillIcon, RecycleIcon } from './icons';

interface ChoicePointProps {
  onChoice: (choice: 'landfill' | 'recycle') => void;
}

const ChoicePoint: React.FC<ChoicePointProps> = ({ onChoice }) => {
  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 rounded-2xl shadow-inner w-full md:w-auto">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Bạn chọn ngã rẽ nào?</h3>
      <div className="flex flex-col md:flex-row gap-4 w-full">
        <button
          onClick={() => onChoice('landfill')}
          className="flex-1 flex flex-col items-center p-4 bg-gray-600 text-white rounded-xl shadow-md hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
        >
          <LandfillIcon className="w-10 h-10 mb-2" />
          <span className="font-semibold">Vứt ra bãi rác</span>
        </button>
        <button
          onClick={() => onChoice('recycle')}
          className="flex-1 flex flex-col items-center p-4 bg-green-500 text-white rounded-xl shadow-md hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
        >
          <RecycleIcon className="w-10 h-10 mb-2" />
          <span className="font-semibold">Tái chế / Tái sử dụng</span>
        </button>
      </div>
    </div>
  );
};

export default ChoicePoint;
