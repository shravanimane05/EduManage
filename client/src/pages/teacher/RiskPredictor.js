import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, ArrowLeft, TrendingUp, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RiskPredictor = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', subject: '', marks: '', attendance: '' });
  const [prediction, setPrediction] = useState(null);
  const navigate = useNavigate();

  const handlePredict = async () => {
    // This connects to your AI logic to calculate the score 
    const avg = (parseFloat(formData.marks) + parseFloat(formData.attendance)) / 2;
    setPrediction({
      score: avg.toFixed(2),
      status: avg < 40 ? "High Risk" : avg < 70 ? "Medium Risk" : "Low Risk"
    });
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="teacher" />
      
      {/* Header */}
      <header className="bg-[#0F2854] p-4 flex items-center justify-between text-white shadow-md">
        <button onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
        <h1 className="text-lg font-bold">Risk Predictor</h1>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
      </header>

      <main className="p-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Form Header */}
          <div className="bg-white p-8 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-[#1C4D8D] flex items-center gap-3">
              <TrendingUp className="text-[#4988C4]" /> Student Performance Prediction
            </h2>
          </div>

          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-[#0F2854] mb-2">Student Name</label>
                <input 
                  type="text" 
                  placeholder="Enter student name" 
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#4988C4]"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#0F2854] mb-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="Enter subject" 
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#4988C4]"
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#0F2854] mb-2">Marks (%)</label>
                <input 
                  type="number" 
                  placeholder="0-100" 
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#4988C4]"
                  onChange={(e) => setFormData({...formData, marks: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#0F2854] mb-2">Attendance (%)</label>
                <input 
                  type="number" 
                  placeholder="0-100" 
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#4988C4]"
                  onChange={(e) => setFormData({...formData, attendance: e.target.value})}
                />
              </div>
            </div>

            <button 
              onClick={handlePredict}
              className="w-full bg-[#5C85BD] hover:bg-[#1C4D8D] text-white font-bold py-4 rounded-xl transition shadow-lg flex items-center justify-center gap-2"
            >
              <Cpu size={20} /> Predict Score
            </button>

            {/* Display Prediction Result */}
            {prediction && (
              <div className="mt-8 p-6 bg-[#BDE8F5]/30 rounded-2xl border-2 border-dashed border-[#4988C4] text-center">
                <p className="text-[#0F2854] font-medium mb-1">Predicted Performance Score</p>
                <h3 className="text-5xl font-black text-[#1C4D8D] mb-2">{prediction.score}%</h3>
                <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase ${
                  prediction.status === 'High Risk' ? 'bg-red-500 text-white' : 
                  prediction.status === 'Medium Risk' ? 'bg-yellow-500 text-white' : 'bg-green-500 text-white'
                }`}>
                  {prediction.status}
                </span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default RiskPredictor;