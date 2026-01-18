import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, ArrowLeft } from 'lucide-react';
import { Line, Bar } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Analytics = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // 1. Current Performance Data (Line Chart) 
  const performanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [{
      label: 'score',
      data: [75, 82, 78, 85, 88, 90],
      borderColor: '#1C4D8D',
      backgroundColor: '#1C4D8D',
      tension: 0.4,
    }]
  };

  // 2. Monthly Attendance Data (Bar Chart) 
  const monthlyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'attendance',
      data: [85, 90, 95, 92, 88, 98],
      backgroundColor: '#5C85BD',
    }]
  };

  // 3. Subject-wise Attendance Data 
  const subjectData = {
    labels: ['Math', 'Physics', 'Chemistry', 'CS', 'English'],
    datasets: [{
      label: 'attendance',
      data: [90, 85, 88, 95, 82],
      backgroundColor: '#0F2854',
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
    scales: { y: { min: 0, max: 100 } }
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="student" />
      
      {/* Header  */}
      <header className="bg-[#0F2854] p-4 flex items-center justify-between text-white shadow-md">
        <button onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
        <h1 className="text-lg font-bold">Analytics</h1>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
      </header>

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Top Mini Cards  */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-400 text-xs font-bold uppercase">Semester</p>
            <h2 className="text-3xl font-bold">6</h2>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-400 text-xs font-bold uppercase">Attendance</p>
            <h2 className="text-3xl font-bold text-[#1C4D8D]">92%</h2>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-400 text-xs font-bold uppercase">Backlog</p>
            <h2 className="text-3xl font-bold">0</h2>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-400 text-xs font-bold uppercase">CGPA</p>
            <h2 className="text-3xl font-bold">8.5</h2>
          </div>
        </div>

        {/* Performance and Monthly Charts Row  */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm h-80">
            <h3 className="font-bold text-[#0F2854] mb-4">Current Performance</h3>
            <div className="h-60"><Line data={performanceData} options={chartOptions} /></div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm h-80">
            <h3 className="font-bold text-[#0F2854] mb-4">Monthly Attendance</h3>
            <div className="h-60"><Bar data={monthlyData} options={chartOptions} /></div>
          </div>
        </div>

        {/* Subject-wise Attendance  */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-[#0F2854] mb-4">Subject-wise Attendance</h3>
          <div className="h-80">
            <Bar 
              data={subjectData} 
              options={{...chartOptions, maintainAspectRatio: false}} 
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;