import React, { useState } from 'react';
import { TrophyIcon } from './icons'; // Assuming TrophyIcon is created

interface CertificationProps {
  onReset: () => void;
}

const Certification: React.FC<CertificationProps> = ({ onReset }) => {
  const [userName, setUserName] = useState('');

  const handleDownload = () => {
    alert(`Chứng nhận "Chuyên gia bé nhỏ về Vật liệu" cho ${userName || 'bạn'} đang được "tải xuống"!`);
    onReset();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full relative">
        <div className="text-center border-4 border-yellow-400 p-6 rounded-lg bg-yellow-50">
          <h1 className="text-3xl font-bold text-yellow-800">CHỨNG NHẬN</h1>
          <p className="text-yellow-600 mt-2">Đã hoàn thành xuất sắc</p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6">Hành trình Eco</h2>
          <p className="mt-4 text-gray-600">Chứng nhận này được trao cho:</p>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Nhập tên của bạn ở đây"
            className="text-center text-3xl font-serif text-blue-600 bg-transparent border-b-2 border-dotted border-gray-400 focus:outline-none focus:border-blue-500 my-4 w-full"
          />
          <p className="text-sm text-gray-500 mt-6">
            Vì đã thể hiện sự hiểu biết sâu sắc về vòng đời vật liệu và tầm quan trọng của phát triển bền vững.
          </p>
          <div className="mt-8 flex justify-between items-center">
             <div>
                <p className="text-xs text-gray-500 border-t border-gray-400 pt-1">Ngày cấp</p>
                <p className="font-semibold text-gray-700">{new Date().toLocaleDateString('vi-VN')}</p>
             </div>
             <div>
                <p className="text-xs text-gray-500 border-t border-gray-400 pt-1">Tổ chức</p>
                <p className="font-semibold text-gray-700">EcoJourney</p>
             </div>
          </div>
        </div>
        <button
          onClick={handleDownload}
          className={`w-full mt-6 px-6 py-3 font-bold rounded-lg shadow-md transition-all duration-300 bg-blue-500 text-white hover:bg-blue-600`}
        >
          Tải chứng nhận & Khám phá lại
        </button>
      </div>
    </div>
  );
};

export default Certification;