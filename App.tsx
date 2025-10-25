import React, { useState, useMemo } from 'react';
import MaterialSelector from './components/MaterialSelector';
import LifecycleVisualizer from './components/LifecycleVisualizer';
import Quiz from './components/Quiz';
import Certification from './components/Certification';
import type { MaterialLifecycle } from './types';
import { MATERIAL_LIFECYCLES, QUIZ_DATA } from './constants';

const App: React.FC = () => {
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialLifecycle | null>(null);
  const [isQuizVisible, setQuizVisible] = useState(false);
  const [isCertificationVisible, setCertificationVisible] = useState(false);
  const [completedMaterials, setCompletedMaterials] = useState(new Set<string>());
  const [totalScore, setTotalScore] = useState(0);
  
  const totalQuestions = useMemo(() => {
    return Object.values(QUIZ_DATA).flat().length;
  }, []);

  const handleSelectMaterial = (material: MaterialLifecycle) => {
    if (completedMaterials.has(material.id)) return;
    setSelectedMaterial(material);
    setQuizVisible(false);
  };

  const handleQuizStart = () => {
    setQuizVisible(true);
  };

  const handleQuizComplete = (score: number) => {
    if (!selectedMaterial) return;

    const newTotalScore = totalScore + score;
    setTotalScore(newTotalScore);
    
    const newCompleted = new Set(completedMaterials);
    newCompleted.add(selectedMaterial.id);
    setCompletedMaterials(newCompleted);

    setQuizVisible(false);
    setSelectedMaterial(null); // Return to selector

    // Check for certification condition
    if (newCompleted.size === MATERIAL_LIFECYCLES.length) {
      const finalPercentage = (newTotalScore / totalQuestions) * 100;
      if (finalPercentage > 80) {
        setCertificationVisible(true);
      } else {
        alert(`Bạn đã hoàn thành tất cả các bài học nhưng chưa đạt yêu cầu (>80%).\nĐiểm của bạn: ${finalPercentage.toFixed(0)}%.\n\nHãy thử lại để trở thành Chuyên gia bé nhỏ nhé!`);
        handleReset();
      }
    }
  };
  
  const handleReset = () => {
    setCertificationVisible(false);
    setCompletedMaterials(new Set());
    setTotalScore(0);
    setSelectedMaterial(null);
    setQuizVisible(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-4xl font-bold text-center text-green-600">Hành trình Eco</h1>
          <p className="text-center text-gray-500 mt-1">Khám phá vòng đời của các vật liệu quanh ta.</p>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8 space-y-8">
        {!selectedMaterial && (
           <MaterialSelector 
            onSelectMaterial={handleSelectMaterial}
            completedMaterials={completedMaterials}
          />
        )}
       
        {selectedMaterial && (
          <LifecycleVisualizer 
            material={selectedMaterial}
            onQuizStart={handleQuizStart}
          />
        )}
      </main>

      {isQuizVisible && selectedMaterial && (
        <Quiz 
          material={selectedMaterial}
          onComplete={handleQuizComplete}
        />
      )}

      {isCertificationVisible && (
        <Certification
          onReset={handleReset}
        />
      )}

      <footer className="text-center p-4 mt-8 text-gray-500 text-sm">
        <p>Được tạo ra với mục đích giáo dục về môi trường.</p>
      </footer>
    </div>
  );
};

export default App;