import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, AlertCircle, User, BookOpen, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [studentData, setStudentData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get student data from localStorage or API
    const studentInfo = localStorage.getItem('studentData');
    if (studentInfo) {
      setStudentData(JSON.parse(studentInfo));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="student" />
      
      {/* Header  */}
      <header className="bg-[#0F2854] p-4 flex items-center justify-between text-white shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="hover:bg-white/10 p-1 rounded">
            <Menu size={24} />
          </button>
          <h1 className="text-lg font-bold flex items-center gap-2 uppercase tracking-wider">
            <BookOpen size={20} className="text-[#4988C4]" /> Student Portal
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full cursor-pointer border border-white/20">
            <User size={18} />
            <span className="text-sm font-medium">John Doe | A</span>
          </div>
          <button 
            onClick={handleLogout}
            className="hover:bg-red-500/20 p-2 rounded transition-colors flex items-center gap-2 text-sm font-medium"
            title="Logout"
          >
            <LogOut size={18} />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Top Stats Cards  */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-8 border-[#0F2854]">
            <p className="text-gray-400 text-xs font-bold uppercase">CGPA</p>
            <h2 className="text-4xl font-bold">8.5</h2>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-8 border-yellow-500">
            <p className="text-gray-400 text-xs font-bold uppercase">Risk Score</p>
            <h2 className="text-4xl font-bold text-[#0F2854]">35</h2>
            <p className="text-green-500 text-xs font-bold">Low Risk</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-8 border-[#1C4D8D]">
            <p className="text-gray-400 text-xs font-bold uppercase">Attendance</p>
            <h2 className="text-4xl font-bold text-[#0F2854]">92%</h2>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-8 border-red-500">
            <p className="text-gray-400 text-xs font-bold uppercase">Alerts</p>
            <h2 className="text-4xl font-bold text-[#0F2854]">3</h2>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-8 border-purple-500">
            <p className="text-gray-400 text-xs font-bold uppercase">Division</p>
            <h2 className="text-4xl font-bold text-[#0F2854]">A</h2>
          </div>
        </div>

        {/* Alerts Section  */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="flex items-center gap-2 text-red-600 font-bold mb-4">
            <AlertCircle size={20}/> Alerts
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
              <p className="text-red-800 font-medium">Assignment submission pending for Data Structures</p>
              <p className="text-red-400 text-xs">Due: Jan 20, 2026</p>
            </div>
            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
              <p className="text-yellow-800 font-medium">Attendance below 75% in Physics Lab</p>
              <p className="text-yellow-500 text-xs">Current: 72%</p>
            </div>
            <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
              <p className="text-blue-800 font-medium">New teacher feedback available</p>
              <p className="text-blue-400 text-xs">Posted: 2 hours ago</p>
            </div>
          </div>
        </div>

        {/* Floating Chatbot [cite: 7, 14] */}
        <div className="fixed bottom-6 right-6 bg-[#0F2854] p-4 rounded-full text-white shadow-2xl cursor-pointer">
          💬
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;