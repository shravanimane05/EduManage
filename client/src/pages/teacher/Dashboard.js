import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, User, LayoutDashboard, Users, AlertTriangle, MessageSquare, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend, Filler);

const TeacherDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const stats = [
    { title: "Total Students", value: "120", icon: <Users size={20} />, color: "bg-blue-600" },
    { title: "High Risk", value: "12", icon: <AlertTriangle size={20} />, color: "bg-red-500" },
    { title: "Pending Queries", value: "08", icon: <MessageSquare size={20} />, color: "bg-yellow-500" },
  ];

  const highRiskStudents = [
    { name: "Student A", prn: "PRN001", riskScore: 85 },
    { name: "Student B", prn: "PRN002", riskScore: 78 },
    { name: "Student C", prn: "PRN003", riskScore: 72 },
  ];

  // Risk Distribution Pie Chart Data
  const riskDistributionData = {
    labels: ['Low Risk', 'Medium Risk', 'High Risk'],
    datasets: [
      {
        data: [45, 35, 20],
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderWidth: 2,
      },
    ],
  };

  // Semester-wise Avg CGPA Line Chart Data
  const semesterCgpaData = {
    labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6'],
    datasets: [
      {
        label: 'CGPA',
        data: [7.2, 7.5, 7.8, 8.0, 8.2, 8.3],
        borderColor: '#1C4D8D',
        backgroundColor: 'rgba(28, 77, 141, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: '#1C4D8D',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          font: { size: 12, weight: '500' },
          padding: 15,
        },
      },
    },
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="teacher" />
      
      {/* Header */}
      <header className="bg-[#0F2854] p-4 flex items-center justify-between text-white shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="hover:bg-white/10 p-1 rounded">
            <Menu size={24} />
          </button>
          <h1 className="text-lg font-bold flex items-center gap-2 uppercase tracking-wider">
            <LayoutDashboard size={20} className="text-[#4988C4]" /> Teacher Portal
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full cursor-pointer border border-white/20">
            <User size={18} />
            <span className="text-sm font-medium">Dr. John Smith</span>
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

      <main className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-black text-[#0F2854]">Dashboard</h2>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-white hover:shadow-md transition-all flex items-center gap-5">
              <div className={`${stat.color} p-4 rounded-xl text-white shadow-lg`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.title}</p>
                <h3 className="text-3xl font-black text-[#0F2854]">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Risk Distribution */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-white hover:shadow-md transition-all">
            <h3 className="text-xl font-bold text-[#0F2854] mb-6">Risk Distribution</h3>
            <div className="flex justify-center">
              <div style={{ width: '250px', height: '250px' }}>
                <Pie data={riskDistributionData} options={chartOptions} />
              </div>
            </div>
          </div>

          {/* Semester-wise Avg CGPA */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-white hover:shadow-md transition-all">
            <h3 className="text-xl font-bold text-[#0F2854] mb-6">Semester-wise Avg CGPA</h3>
            <div style={{ height: '300px' }}>
              <Line data={semesterCgpaData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* High Risk Students Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-white p-8">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle size={24} className="text-red-500" />
            <h3 className="text-2xl font-bold text-[#0F2854]">High Risk Students</h3>
          </div>
          <div className="space-y-4">
            {highRiskStudents.map((student, index) => (
              <div key={index} className="bg-red-50 border border-red-100 p-4 rounded-lg flex items-center justify-between hover:shadow-md transition-all">
                <div>
                  <p className="font-bold text-[#0F2854]">{student.name}</p>
                  <p className="text-sm text-gray-600">{student.prn}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Risk Score</p>
                    <p className="text-2xl font-bold text-red-600">{student.riskScore}</p>
                  </div>
                  <button 
                    onClick={() => navigate('/teacher/search-student')}
                    className="bg-[#1C4D8D] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0F2854] transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;