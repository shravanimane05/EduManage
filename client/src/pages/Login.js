import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [role, setRole] = useState('student'); // 
  const navigate = useNavigate();

  const handleSignIn = () => {
    // Navigate based on selected role
    role === 'student' ? navigate('/student/dashboard') : navigate('/teacher/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0F2854]">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-center">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="bg-[#1C4D8D] p-4 rounded-full text-white text-3xl">🎓</div>
        </div>
        
        <h2 className="text-3xl font-bold text-[#0F2854] mb-8">EduManage Portal</h2>
        
        <div className="space-y-6 text-left">
          <div>
            <label className="block text-sm font-bold text-[#0F2854] mb-1">Username</label>
            <input type="text" placeholder="Enter username" className="w-full p-3 border rounded-lg focus:outline-[#4988C4]" />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-[#0F2854] mb-1">Password</label>
            <input type="password" placeholder="Enter password" className="w-full p-3 border rounded-lg focus:outline-[#4988C4]" />
          </div>
          
          <p className="text-[#1C4D8D] text-sm cursor-pointer hover:underline font-medium">Forgot Password?</p>

          {/* Role Toggle */}
          <div className="flex bg-[#F8FAFC] p-1 rounded-lg border">
            <button 
              onClick={() => setRole('student')}
              className={`flex-1 py-2 rounded-md transition ${role === 'student' ? 'bg-[#1C4D8D] text-white shadow-md' : 'text-[#0F2854]'}`}
            >Student</button>
            <button 
              onClick={() => setRole('teacher')}
              className={`flex-1 py-2 rounded-md transition ${role === 'teacher' ? 'bg-[#1C4D8D] text-white shadow-md' : 'text-[#0F2854]'}`}
            >Teacher</button>
          </div>

          <button 
            onClick={handleSignIn}
            className="w-full bg-[#1C4D8D] hover:bg-[#0F2854] text-white font-bold py-3 rounded-lg transition-all"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;