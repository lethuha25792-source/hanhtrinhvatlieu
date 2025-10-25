
import React, { useState, useEffect } from 'react';
import type { MaterialLifecycle } from '../types';
import StageCard from './StageCard';
import ChoicePoint from './ChoicePoint';
import { ArrowRightIcon } from './icons';

interface LifecycleVisualizerProps {
  material: MaterialLifecycle;
  onQuizStart: () => void;
}

const LifecycleVisualizer: React.FC<LifecycleVisualizerProps> = ({ material, onQuizStart }) => {
  const [disposalChoice, setDisposalChoice] = useState<'landfill' | 'recycle' | null>(null);

  useEffect(() => {
    setDisposalChoice(null);
  }, [material]);

  const handleChoice = (choice: 'landfill' | 'recycle') => {
    setDisposalChoice(choice);
  };
  
  const finalStage = disposalChoice ? material.disposalOptions[disposalChoice] : null;

  return (
    <div className={`p-4 md:p-8 rounded-2xl shadow-2xl ${material.bgColor}`}>
      <h2 className="text-3xl font-bold text-center mb-2">{`Vòng đời của: ${material.name}`}</h2>
      <p className="text-center text-gray-600 mb-8">{`Hãy cùng xem hành trình của ${material.objectExample.toLowerCase()}.`}</p>

      <div className="flex overflow-x-auto space-x-4 pb-6 items-stretch">
        {material.stages.map((stage, index) => (
          <React.Fragment key={stage.title}>
            <StageCard stage={stage} />
            {index < material.stages.length -1 && <ArrowRightIcon className="w-10 h-10 text-gray-400 self-center shrink-0" />}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4">
          <ArrowRightIcon className="w-10 h-10 text-gray-400 self-center shrink-0 rotate-90 md:rotate-0" />
          <ChoicePoint onChoice={handleChoice} />
          {finalStage && <ArrowRightIcon className="w-10 h-10 text-gray-400 self-center shrink-0 rotate-90 md:rotate-0" />}
          {finalStage && (
              <div className="animate-fade-in">
                  <StageCard stage={finalStage} />
              </div>
          )}
      </div>

      {disposalChoice && (
        <div className="mt-12 text-center animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-800">Bạn đã sẵn sàng kiểm tra kiến thức chưa?</h3>
          <p className="text-gray-600 mt-2 mb-6">Hãy xem bạn đã học được những gì về tái chế và tác động môi trường.</p>
          <button 
            onClick={onQuizStart}
            className={`px-8 py-4 ${material.primaryColor.replace('text', 'bg')} text-white font-bold rounded-full shadow-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105`}
          >
            Bắt đầu Quiz!
          </button>
        </div>
      )}
    </div>
  );
};

export default LifecycleVisualizer;
