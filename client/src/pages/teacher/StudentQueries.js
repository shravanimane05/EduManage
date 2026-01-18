import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, ArrowLeft, Search, CheckCircle, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const StudentQueries = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [replyText, setReplyText] = useState({});
  const navigate = useNavigate();

  // Fetch queries from database on component mount
  useEffect(() => {
    const fetchQueries = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/teacher/queries');
        setQueries(response.data || []);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch queries:', error);
        setLoading(false);
      }
    };
    fetchQueries();
  }, []);

  const handleReply = async (queryId, studentId) => {
    if (!replyText[queryId]) {
      alert('Please enter a reply');
      return;
    }

    try {
      await axios.patch(`http://localhost:5000/api/teacher/query/${queryId}`, {
        reply: replyText[queryId],
        status: 'In Progress'
      });
      alert('Reply sent successfully!');
      setReplyText({ ...replyText, [queryId]: '' });
      // Refresh queries
      const response = await axios.get('http://localhost:5000/api/teacher/queries');
      setQueries(response.data || []);
    } catch (error) {
      console.error('Failed to send reply:', error);
      alert('Error sending reply');
    }
  };

  const handleMarkAsSolved = async (queryId) => {
    try {
      await axios.patch(`http://localhost:5000/api/teacher/query/${queryId}`, {
        status: 'Solved'
      });
      alert('Query marked as solved!');
      // Refresh queries
      const response = await axios.get('http://localhost:5000/api/teacher/queries');
      setQueries(response.data || []);
    } catch (error) {
      console.error('Failed to update query:', error);
      alert('Error updating query');
    }
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="teacher" />
      
      {/* Header */}
      <header className="bg-[#0F2854] p-4 flex items-center justify-between text-white shadow-md">
        <button onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
        <h1 className="text-lg font-bold uppercase tracking-tight">Student Queries</h1>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
      </header>

      <main className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search student by name or PRN..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-4 pl-12 rounded-xl border-none shadow-sm outline-none focus:ring-2 focus:ring-[#4988C4]"
          />
        </div>

        {/* Query Cards List */}
        <div className="space-y-6">
          {loading ? (
            <p className="text-center text-gray-500">Loading queries...</p>
          ) : queries.length === 0 ? (
            <p className="text-center text-gray-500">No queries found</p>
          ) : (
            queries
              .filter(q =>
                q.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                q.studentId?.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((q) => (
            <div key={q._id} className="bg-white rounded-2xl shadow-sm p-6 border-l-8 border-white hover:border-[#4988C4] transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F1F5F9] rounded-lg flex items-center justify-center text-[#0F2854]">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0F2854] mb-1">{q.title}</h3>
                    <div className="flex flex-wrap gap-x-4 text-xs font-medium text-gray-400">
                      <span>{q.studentName}</span>
                      <span>•</span>
                      <span className="font-mono">{q.studentId}</span>
                      <span>•</span>
                      <span>{q.type}</span>
                      <span>•</span>
                      <span>{q.date || new Date(q.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                  q.status === 'Solved' ? 'bg-green-100 text-green-600' : q.status === 'In Progress' ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {q.status}
                </span>
              </div>

              <p className="text-[#1C4D8D] text-sm mb-4 leading-relaxed bg-gray-50 p-4 rounded-lg">
                {q.descriptor}
              </p>

              {q.reply && (
                <div className="bg-green-50 p-4 rounded-lg border border-green-100 mb-4">
                  <p className="text-xs font-bold text-green-600 mb-2">YOUR REPLY:</p>
                  <p className="text-green-800 text-sm">{q.reply}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button 
                  onClick={() => handleMarkAsSolved(q._id)}
                  className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-green-700 transition shadow-md"
                >
                  <CheckCircle size={16} />
                  Mark as Solved
                </button>
              </div>

              {q.status !== 'Solved' && (
                <div className="mt-4 pt-4 border-t">
                  <div className="flex gap-2">
                    <textarea 
                      value={replyText[q._id] || ''}
                      onChange={(e) => setReplyText({ ...replyText, [q._id]: e.target.value })}
                      placeholder="Type your reply..." 
                      className="flex-1 p-3 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#4988C4]"
                      rows="2"
                    ></textarea>
                    <button 
                      onClick={() => handleReply(q._id, q.studentId)}
                      className="bg-[#1C4D8D] text-white px-5 py-3 rounded-lg font-bold hover:bg-[#0F2854] transition flex items-center gap-2"
                    >
                      <Send size={16} />
                      Send
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentQueries;