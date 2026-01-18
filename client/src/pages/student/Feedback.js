import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, ArrowLeft, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Feedback = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Mock feedback data 
  const feedbackData = [
    {
      id: 1,
      teacher: "Dr. Smith",
      subject: "Data Structures",
      comment: "Excellent performance on recent assignments. Keep up the good work!",
      date: "2026-01-10",
      rating: 5,
      sentiment: "Positive"
    },
    {
      id: 2,
      teacher: "Prof. Johnson",
      subject: "Physics",
      comment: "Need to improve lab attendance. Please focus more on practical sessions.",
      date: "2026-01-12",
      rating: 3,
      sentiment: "Neutral"
    },
    {
      id: 3,
      teacher: "Dr. Williams",
      subject: "Mathematics",
      comment: "Good understanding of concepts. Work on solving complex problems faster.",
      date: "2026-01-14",
      rating: 4,
      sentiment: "Positive"
    }
  ];

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="student" />
      
      {/* Header */}
      <header className="bg-[#1C4D8D] p-4 flex items-center justify-between text-white shadow-md">
        <button onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
        <h1 className="text-lg font-bold uppercase">Teacher Feedback</h1>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
      </header>

      <main className="p-6 max-w-5xl mx-auto space-y-6">
        {feedbackData.map((fb) => (
          <div key={fb.id} className="bg-white rounded-2xl shadow-sm p-8 border border-white hover:border-[#4988C4] transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-[#0F2854]">{fb.teacher}</h3>
                <p className="text-[#4988C4] text-sm font-medium">{fb.subject}</p>
              </div>
              {/* Star Rating System */}
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    fill={i < fb.rating ? "currentColor" : "none"} 
                    className={i < fb.rating ? "" : "text-gray-200"}
                  />
                ))}
              </div>
            </div>

            <p className="text-[#0F2854] leading-relaxed mb-6 italic">
              "{fb.comment}"
            </p>

            <div className="flex justify-between items-center border-t pt-4">
              <span className="text-gray-400 text-sm">{fb.date}</span>
              <span className={`px-4 py-1 rounded-full text-xs font-bold ${
                fb.sentiment === 'Positive' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
              }`}>
                {fb.sentiment}
              </span>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default Feedback;