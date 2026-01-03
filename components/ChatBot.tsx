
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Loader2, Sparkles, Brain } from 'lucide-react';
import { createChatSession, deepLiteraryAnalysis } from '../services/geminiService';
import { ChatMessage } from '../types';

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Greetings, fellow bookworm. I am Lumina, your literary sage. What wisdom do you seek today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [useThinking, setUseThinking] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current = createChatSession();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      if (useThinking) {
        // Use Gemini 3 Pro with Thinking Budget for complex queries
        const response = await deepLiteraryAnalysis(input);
        setMessages(prev => [...prev, { role: 'model', text: response }]);
      } else {
        // Normal streaming chat
        const response = await chatRef.current.sendMessage({ message: input });
        setMessages(prev => [...prev, { role: 'model', text: response.text }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: "Forgive me, my literary senses are temporarily clouded. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[450px] bg-white shadow-2xl z-[100] flex flex-col border-l border-orange-100 animate-in slide-in-from-right duration-300">
      <div className="p-6 bg-orange-950 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2 rounded-xl">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-bold serif">Lumina Sage</h3>
            <span className="text-[10px] uppercase tracking-widest text-orange-200 font-bold">AI Literary Guide</span>
          </div>
        </div>
        <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors">
          <X size={24} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fcfaf7]">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
              m.role === 'user' 
              ? 'bg-orange-600 text-white' 
              : 'bg-white border border-orange-100 text-orange-950'
            }`}>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {m.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-orange-100 p-4 rounded-2xl flex items-center gap-2">
              <Loader2 className="animate-spin text-orange-600" size={16} />
              <span className="text-sm text-orange-900/60 font-medium">Lumina is contemplating...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-orange-100 space-y-4">
        <div className="flex items-center justify-between px-2">
          <button 
            onClick={() => setUseThinking(!useThinking)}
            className={`flex items-center gap-2 text-xs font-bold transition-all ${
              useThinking ? 'text-purple-600' : 'text-gray-400'
            }`}
          >
            <Brain size={14} /> {useThinking ? 'Thinking Mode Active' : 'Standard Mode'}
          </button>
          <span className="text-[10px] text-gray-400 uppercase tracking-tighter">Powered by Gemini 3 Pro</span>
        </div>
        <div className="relative">
          <textarea 
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="Ask about themes, character arcs, or comparisons..."
            className="w-full bg-gray-50 text-orange-950 border border-gray-100 rounded-2xl p-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all resize-none placeholder:text-orange-900/30"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="absolute right-3 bottom-3 bg-orange-600 text-white p-2 rounded-xl hover:bg-orange-700 disabled:opacity-50 transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
