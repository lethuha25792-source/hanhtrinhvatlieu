import type React from 'react';

export interface Stage {
  title: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  environmentalImpact?: string;
  colorClass: string;
}

export interface MaterialLifecycle {
  id: string;
  name: string;
  objectExample: string;
  stages: Stage[];
  disposalOptions: {
    landfill: Stage;
    recycle: Stage;
  };
  primaryColor: string;
  bgColor: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizData {
  [materialId: string]: QuizQuestion[];
}
