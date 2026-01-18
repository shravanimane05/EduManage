import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, ArrowLeft, Upload, Loader2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { submitQuery, fetchQueries } from '../../services/api'; //

const QueryForm = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  // Form State [cite: 5]
  const [formData, setFormData] = useState({
    title: '',
    descriptor: '',
    type: 'Academic',
    module: ''
  });

  // Fetch queries on load
  useEffect(() => {
    loadQueryHistory();
  }, []);

  const loadQueryHistory = async () => {
    try {
      const response = await fetchQueries();
      // Filter for this specific student (John Doe for demo)
      const myQueries = response.data.filter(q => q.studentId === "PRN12345");
      setHistory(myQueries);
    } catch (err) {
      console.error("Failed to load history", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.descriptor) return alert("Please fill required fields");

    setLoading(true);
    const payload = {
      ...formData,
      studentId: "PRN12345", // Mock ID [cite: 3]
      studentName: "John Doe"
    };

    try {
      await submitQuery(payload); //
      alert("Query submitted to MongoDB successfully!");
      setFormData({ title: '', descriptor: '', type: 'Academic', module: '' });
      loadQueryHistory(); // Refresh table
    } catch (err) {
      alert("Error saving query. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status) => {
    if (status === 'Solved') return 'bg-green-100 text-green-600';
    if (status === 'In Progress') return 'bg-blue-100 text-blue-600';
    return 'bg-yellow-100 text-yellow-600';
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="student" />
      
      <header className="bg-[#1C4D8D] p-4 flex items-center justify-between text-white shadow-md">
        <button onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
        <h1 className="text-lg font-bold">Query Form</h1>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
      </header>

      <main className="p-6 max-w-5xl mx-auto space-y-8">
        {/* Submit Section */}
        <section className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-xl font-bold text-[#0F2854] mb-6">Submit New Query</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-[#0F2854] mb-2">Title *</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="Enter query title" 
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#4988C4] outline-none" 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0F2854] mb-2">Descriptor *</label>
              <textarea 
                rows="4" 
                value={formData.descriptor}
                onChange={(e) => setFormData({...formData, descriptor: e.target.value})}
                placeholder="Describe your query in detail..." 
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#4988C4] outline-none resize-none"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#0F2854] mb-2">Query Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full p-3 border rounded-lg bg-white outline-none"
                >
                  <option value="Academic">Academic</option>
                  <option value="Administrative">Administrative</option>
                  <option value="Technical">Technical</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F2854] mb-2">Module</label>
                <input 
                  type="text" 
                  value={formData.module}
                  onChange={(e) => setFormData({...formData, module: e.target.value})}
                  placeholder="e.g., Data Structures" 
                  className="w-full p-3 border rounded-lg outline-none" 
                />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-[#1C4D8D] text-white font-bold py-3 rounded-xl hover:bg-[#0F2854] transition shadow-md flex justify-center items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={20} />}
              {loading ? "Saving to Database..." : "Submit Query"}
            </button>
          </form>
        </section>

        {/* History Table */}
        <section className="bg-white rounded-2xl shadow-sm p-8 overflow-hidden">
          <h2 className="text-xl font-bold text-[#0F2854] mb-6">Your Queries</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-400 text-sm">
                  <th className="pb-4 font-bold uppercase">Title</th>
                  <th className="pb-4 font-bold uppercase">Module</th>
                  <th className="pb-4 font-bold uppercase">Date</th>
                  <th className="pb-4 font-bold uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {history.length > 0 ? history.map((q) => (
                  <tr key={q._id} className="text-[#0F2854]">
                    <td className="py-4 font-medium">{q.title}</td>
                    <td className="py-4">{q.module || 'N/A'}</td>
                    <td className="py-4 text-gray-500">{q.date}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(q.status)}`}>
                        {q.status}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="4" className="py-10 text-center text-gray-400 italic">No queries found in database.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default QueryForm;