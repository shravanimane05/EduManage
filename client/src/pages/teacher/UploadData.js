import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Menu, ArrowLeft, Upload, FileText, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UploadData = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [recentUploads, setRecentUploads] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch recent uploads (you can implement this based on your needs)
    // For now, we'll just show uploaded files in localStorage
    const uploads = JSON.parse(localStorage.getItem('uploads') || '[]');
    setRecentUploads(uploads);
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    if (!validTypes.includes(file.type)) {
      setMessage({ type: 'error', text: 'Only CSV and Excel files are allowed' });
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:5000/api/teacher/upload-students', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setMessage({ type: 'success', text: `✓ ${response.data.message}` });

      // Add to recent uploads
      const newUpload = {
        id: Date.now(),
        name: file.name,
        date: new Date().toISOString().split('T')[0],
        status: 'Processed',
        count: response.data.count
      };
      
      const updatedUploads = [newUpload, ...recentUploads].slice(0, 10);
      setRecentUploads(updatedUploads);
      localStorage.setItem('uploads', JSON.stringify(updatedUploads));

      // Reset file input
      e.target.value = '';
    } catch (error) {
      setMessage({ type: 'error', text: `✗ ${error.response?.data?.message || error.message}` });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#BDE8F5]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} role="teacher" />
      
      {/* Header */}
      <header className="bg-[#0F2854] p-4 flex items-center justify-between text-white shadow-md">
        <button onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
        <h1 className="text-lg font-bold">Upload Data</h1>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
      </header>

      <main className="p-6 max-w-5xl mx-auto space-y-8">
        {/* Upload Interface */}
        <section className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-3 text-[#1C4D8D] mb-6">
            <FileText size={28} />
            <h2 className="text-xl font-bold">Upload Student Data</h2>
          </div>

          <p className="text-gray-500 text-sm mb-6">
            Upload student attendance, marks, and performance data in CSV or Excel format.
          </p>

          {/* Status Message */}
          {message.text && (
            <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
              {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              <span className="text-sm font-medium">{message.text}</span>
            </div>
          )}

          {/* Supported Formats Info Box */}
          <div className="bg-[#BDE8F5]/30 p-4 rounded-xl border border-blue-100 mb-8">
            <h4 className="text-[#0F2854] text-xs font-bold uppercase mb-2">Supported Formats & CSV Structure:</h4>
            <ul className="text-xs text-[#1C4D8D] space-y-1">
              <li>• <strong>Formats:</strong> CSV (.csv), Excel (.xlsx, .xls)</li>
              <li>• <strong>Required Columns:</strong> PRN, Name, CGPA, Attendance, Backlogs, Semester, Division</li>
              <li>• <strong>Maximum file size:</strong> 10MB</li>
              <li className="mt-2">• <strong>Example CSV:</strong> PRN,Name,CGPA,Attendance,Backlogs,Semester,Division</li>
              <li>• PRN12345,John Doe,8.5,92,0,6,A</li>
            </ul>
          </div>

          {/* Drag and Drop Zone */}
          <label className="border-2 border-dashed border-[#4988C4] rounded-2xl p-12 flex flex-col items-center justify-center text-[#1C4D8D] bg-blue-50/20 hover:bg-blue-50 transition cursor-pointer group">
            <input 
              type="file" 
              accept=".csv,.xlsx,.xls" 
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
            <div className="bg-white p-4 rounded-full shadow-md mb-4 group-hover:scale-110 transition-transform">
              {uploading ? <Loader size={32} className="animate-spin" /> : <Upload size={32} />}
            </div>
            <span className="text-lg font-bold">{uploading ? 'Uploading...' : 'Click to upload or drag and drop'}</span>
            <span className="text-gray-400 text-sm mt-1">CSV, XLSX, or XLS files only</span>
          </label>
        </section>

        {/* Recent Uploads Log */}
        {recentUploads.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-[#0F2854]">Recent Uploads</h3>
            <div className="space-y-3">
              {recentUploads.map((upload) => (
                <div key={upload.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between border border-transparent hover:border-[#BDE8F5] transition">
                  <div className="flex items-center gap-4">
                    <div className="text-gray-400"><FileText size={20} /></div>
                    <div>
                      <p className="text-sm font-bold text-[#0F2854]">{upload.name}</p>
                      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{upload.date} • {upload.count} students</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                    <CheckCircle size={14} className="text-green-500" />
                    <span className="text-[10px] font-bold text-green-600 uppercase">{upload.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default UploadData;