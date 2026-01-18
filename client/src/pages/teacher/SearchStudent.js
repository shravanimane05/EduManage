import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, ArrowLeft, Search, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SearchStudent = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch students from database on component mount
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/teacher/students');
        setStudents(response.data || []);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch students:', error);
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const getRiskColor = (score) => {
    if (score < 40) return 'bg-green-100 text-green-600';
    if (score < 70) return 'bg-yellow-100 text-yellow-600';
    return 'bg-red-100 text-red-600';
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="teacher" />
      
      {/* Header */}
      <header className="bg-[#0F2854] p-4 flex items-center justify-between text-white shadow-md">
        <button onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
        <h1 className="text-lg font-bold">Individual Student</h1>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
      </header>

      <main className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or PRN..." 
            className="w-full p-4 pl-12 rounded-xl border-none shadow-sm outline-none focus:ring-2 focus:ring-[#4988C4]"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Student Cards List */}
        <div className="space-y-6">
          {loading ? (
            <p className="text-center text-gray-500">Loading students...</p>
          ) : students.length === 0 ? (
            <p className="text-center text-gray-500">No students found</p>
          ) : (
            students
              .filter(student => 
                student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.prn.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((student) => (
            <div key={student.prn} className="bg-white rounded-2xl shadow-sm p-6 space-y-6 border border-white hover:border-[#4988C4] transition-all">
              {/* Profile Header */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="bg-[#1C4D8D] p-3 rounded-full text-white"><User size={24}/></div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0F2854]">{student.name}</h3>
                    <p className="text-gray-400 text-xs uppercase font-bold tracking-widest font-mono">PRN: {student.prn}</p>
                  </div>
                </div>
                <span className={`px-4 py-1 rounded-full text-xs font-bold ${getRiskColor(student.riskScore)}`}>
                  Risk Score: {student.riskScore}
                </span>
              </div>

              {/* Stats Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50/50 p-4 rounded-xl border-l-4 border-[#1C4D8D]">
                  <p className="text-gray-400 text-[10px] font-bold uppercase">CGPA</p>
                  <p className="text-2xl font-bold text-[#0F2854]">{student.cgpa}</p>
                </div>
                <div className="bg-green-50/50 p-4 rounded-xl border-l-4 border-green-500">
                  <p className="text-gray-400 text-[10px] font-bold uppercase">Attendance</p>
                  <p className="text-2xl font-bold text-[#0F2854]">{student.attendance}%</p>
                </div>
                <div className="bg-purple-50/50 p-4 rounded-xl border-l-4 border-purple-500">
                  <p className="text-gray-400 text-[10px] font-bold uppercase">Division</p>
                  <p className="text-2xl font-bold text-[#0F2854]">{student.division}</p>
                </div>
              </div>

              {/* Stats Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-yellow-50/50 p-4 rounded-xl border-l-4 border-yellow-500">
                  <p className="text-gray-400 text-[10px] font-bold uppercase">Backlogs</p>
                  <p className="text-xl font-bold text-[#0F2854]">{student.backlogs}</p>
                </div>
                <div className="bg-blue-50/50 p-4 rounded-xl border-l-4 border-[#4988C4]">
                  <p className="text-gray-400 text-[10px] font-bold uppercase">Semester</p>
                  <p className="text-xl font-bold text-[#0F2854]">{student.semester}</p>
                </div>
              </div>
            </div>
          ))
          )}
        </div>
      </main>
    </div>
  );
};

export default SearchStudent;