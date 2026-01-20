import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { chatWithGemini } from '../services/api'; // Integrated with Service Layer

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your EduManage AI. How can I help you today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll logic
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      // API call to Backend Controller
      const response = await chatWithGemini(currentInput);
      
      const botMsg = { 
        role: 'bot', 
        text: response.data.text || "I processed that, but have no specific response." 
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      const status = error?.response?.status;
      const serverMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;

      let friendly = "I'm having trouble connecting to the server. Please check if the backend is running on port 5000.";
      if (status === 429) {
        friendly =
          "Gemini quota is currently exhausted for this API key/project. Please enable Gemini API billing/quota in Google AI Studio (or wait and retry).";
      } else if (serverMessage) {
        friendly = String(serverMessage);
      }

      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: friendly 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#0F2854] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all border-2 border-white flex items-center justify-center"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </button>

      {/* Chat Window Container */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#4988C4] animate-in slide-in-from-bottom-5">
          
          {/* Header with Dark Theme */}
          <div className="bg-[#0F2854] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#4988C4] p-2 rounded-lg"><Bot size={20} /></div>
              <div>
                <h3 className="font-bold text-sm tracking-wide">EduManage AI</h3>
                <p className="text-[10px] text-green-400 font-bold uppercase">Online & Ready</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="opacity-70 hover:opacity-100">
              <X size={20} />
            </button>
          </div>

          {/* Messages Display Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`mt-1 p-1 rounded-full h-fit ${m.role === 'user' ? 'bg-[#1C4D8D] text-white' : 'bg-gray-200 text-gray-600'}`}>
                    {m.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm shadow-sm leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-[#1C4D8D] text-white rounded-tr-none' 
                      : 'bg-white text-[#0F2854] border border-gray-100 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {loading && (
              <div className="flex justify-start items-center gap-2">
                <div className="bg-white p-3 rounded-2xl border border-gray-100 flex gap-1">
                  <Loader2 size={16} className="animate-spin text-[#4988C4]" />
                  <span className="text-xs text-gray-400 font-medium">AI is thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-xl focus-within:ring-2 focus-within:ring-[#4988C4] transition-all">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about attendance, risk, or subjects..."
                className="flex-1 bg-transparent outline-none text-sm px-2 text-[#0F2854]"
                disabled={loading}
              />
              <button 
                onClick={handleSendMessage}
                disabled={loading || !input.trim()}
                className={`p-2 rounded-lg transition-colors ${
                  loading || !input.trim() ? 'text-gray-300' : 'bg-[#1C4D8D] text-white hover:bg-[#0F2854]'
                }`}
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-[9px] text-center text-gray-400 mt-2">
              Powered by Google Gemini AI Engine
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;