import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Core Pages
import Login from './pages/Login';
import Chatbot from './components/Chatbot';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import Analytics from './pages/student/Analytics';
import QueryForm from './pages/student/QueryForm';
import Feedback from './pages/student/Feedback';

// Teacher Pages
import TeacherDashboard from './pages/teacher/Dashboard';
import RiskPredictor from './pages/teacher/RiskPredictor';
import SearchStudent from './pages/teacher/SearchStudent';
import UploadData from './pages/teacher/UploadData';
import StudentQueries from './pages/teacher/StudentQueries';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen">
        <Routes>
          {/* Default Route: Login */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          
          {/* Student Portal Routes */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/analytics" element={<Analytics />} />
          <Route path="/student/query-form" element={<QueryForm />} />
          <Route path="/student/feedback" element={<Feedback />} />

          {/* Teacher Portal Routes */}
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/teacher/risk-predictor" element={<RiskPredictor />} />
          <Route path="/teacher/search-student" element={<SearchStudent />} />
          <Route path="/teacher/upload-data" element={<UploadData />} />
          <Route path="/teacher/query" element={<StudentQueries />} />
        </Routes>
        
        {/* The Gemini Chatbot is persistent across all routes */}
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;