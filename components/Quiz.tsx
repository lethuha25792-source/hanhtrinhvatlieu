import React, { useState } from 'react';
import { QUIZ_DATA } from '../constants';
import type { MaterialLifecycle, QuizQuestion } from '../types';
import { CheckCircleIcon, XCircleIcon, LightbulbIcon } from './icons';

interface QuizProps {
  material: MaterialLifecycle;
  onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ material, onComplete }) => {
  const questions = QUIZ_DATA[material.id] || [];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion: QuizQuestion | undefined = questions[currentQuestionIndex];

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion?.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex === questions.length - 1) {
        onComplete(score);
    } else {
        setIsAnswered(false);
        setSelectedOption(null);
        setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  
  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-white hover:bg-gray-100';
    }
    if (option === currentQuestion?.correctAnswer) {
      return 'bg-green-200 border-green-500';
    }
    if (option === selectedOption) {
      return 'bg-red-200 border-red-500';
    }
    return 'bg-white opacity-60';
  };

  // This should ideally not be reached if onComplete is called correctly
  if (!currentQuestion) {
    return null; 
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-50 rounded-2xl shadow-2xl p-6 md:p-8 max-w-2xl w-full">
        <div className="text-center mb-4">
            <p className="text-sm font-semibold text-gray-500">Câu hỏi {currentQuestionIndex + 1}/{questions.length}</p>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-2">{currentQuestion.question}</h2>
        </div>
        
        <div className="space-y-3 my-6">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              onClick={() => handleOptionClick(option)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 flex items-center justify-between ${getButtonClass(option)}`}
            >
              <span className="font-semibold text-gray-700">{option}</span>
              {isAnswered && option === currentQuestion.correctAnswer && <CheckCircleIcon className="w-6 h-6 text-green-600" />}
              {isAnswered && option === selectedOption && option !== currentQuestion.correctAnswer && <XCircleIcon className="w-6 h-6 text-red-600" />}
            </button>
          ))}
        </div>
        
        {isAnswered && (
          <div className="mt-6 p-4 bg-yellow-100 border-l-4 border-yellow-400 rounded-r-lg animate-fade-in">
            <div className="flex">
                <div className="py-1"><LightbulbIcon className="w-6 h-6 text-yellow-700 mr-3"/></div>
                <div>
                    <p className="font-bold text-yellow-800">Giải thích</p>
                    <p className="text-sm text-yellow-700">{currentQuestion.explanation}</p>
                </div>
            </div>
          </div>
        )}

        {isAnswered && (
            <button
                onClick={handleNextQuestion}
                className={`w-full mt-6 px-6 py-3 font-bold rounded-lg shadow-md transition-all duration-300 bg-green-500 text-white hover:bg-green-600`}
            >
                {currentQuestionIndex === questions.length - 1 ? `Hoàn thành (${score}/${questions.length})` : 'Câu tiếp theo'}
            </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;