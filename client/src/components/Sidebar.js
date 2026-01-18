import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, BarChart2, MessageSquare, Star, LogOut } from 'lucide-react';

const Sidebar = ({ isOpen, onClose, role }) => {
  const navigate = useNavigate();

  // Navigation items based on role [cite: 7, 14]
  const menuItems = role === 'student' ? [
    { name: 'Dashboard', icon: <LayoutDashboard size={20}/>, path: '/student/dashboard' },
    { name: 'Analytics', icon: <BarChart2 size={20}/>, path: '/student/analytics' },
    { name: 'Query Form', icon: <MessageSquare size={20}/>, path: '/student/query-form' },
    { name: 'Teacher Feedback', icon: <Star size={20}/>, path: '/student/feedback' },
  ] : [
    { name: 'Dashboard', icon: <LayoutDashboard size={20}/>, path: '/teacher/dashboard' },
    { name: 'Risk Predictor', icon: <BarChart2 size={20}/>, path: '/teacher/risk-predictor' },
    { name: 'Search Student', icon: <MessageSquare size={20}/>, path: '/teacher/search-student' },
    { name: 'Upload Data', icon: <MessageSquare size={20}/>, path: '/teacher/upload-data' },
    { name: 'Query', icon: <MessageSquare size={20}/>, path: '/teacher/query' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/login');
    onClose();
  };

  return (
    <>
      {/* Overlay  */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>}
      
      <div className={`fixed top-0 left-0 h-full w-64 bg-white z-50 transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 space-y-6">
          <nav className="space-y-4">
            {menuItems.map((item) => (
              <div 
                key={item.name}
                onClick={() => { navigate(item.path); onClose(); }}
                className="flex items-center gap-4 p-3 rounded-lg text-[#0F2854] hover:bg-[#1C4D8D] hover:text-white cursor-pointer transition-all"
              >
                {item.icon} <span className="font-medium">{item.name}</span>
              </div>
            ))}
            <div 
              onClick={handleLogout}
              className="flex items-center gap-4 p-3 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer mt-10 transition-all"
            >
              <LogOut size={20}/> <span className="font-medium">Logout</span>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;