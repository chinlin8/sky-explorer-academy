
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage, Locale } from '../types';

interface ChatInterfaceProps {
  locale: Locale;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ locale }) => {
  const initialMsg = locale === 'zh' 
    ? '你好！我是機長 Captain Sky！想知道關於 A350 或 777 的什麼小知識嗎？'
    : 'Hello! I am Captain Sky! What would you like to know about the A350 or 777 today?';

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: initialMsg, timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const aiResponse = await getGeminiResponse(currentInput, locale, history);
    
    setMessages(prev => [...prev, {
      role: 'model',
      content: aiResponse,
      timestamp: new Date()
    }]);
    setIsLoading(false);
    
    // Auto-focus back to input after sending for better UX
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div className="flex flex-col h-[550px] bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-sky-200 relative z-30">
      <div className="bg-sky-500 px-6 py-4 flex items-center justify-between text-white shadow-md">
        <div className="flex items-center gap-3">
          <span className="text-2xl drop-shadow-sm">👨‍✈️</span>
          <h2 className="font-black text-lg">Captain Sky</h2>
        </div>
        <div className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
          Live Cockpit
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-sky-50/20">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-5 py-3 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-sky-500 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 rounded-tl-none border-2 border-sky-100'
            }`}>
              <p className="text-sm font-semibold leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border-2 border-sky-100 rounded-2xl px-4 py-2 flex gap-1 items-center">
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-5 bg-white border-t-2 border-sky-100">
        <form onSubmit={handleSend} className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={locale === 'zh' ? '問問機長關於飛機的問題...' : 'Ask the Captain about planes...'}
            className="flex-1 bg-sky-50 border-2 border-sky-100 rounded-2xl px-5 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-400/10 transition-all font-bold"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-slate-100 disabled:text-slate-400 text-slate-900 px-6 rounded-2xl font-black transition-all shadow-lg shadow-yellow-400/20 hover:shadow-yellow-400/40 active:scale-95 flex items-center justify-center min-w-[64px]"
          >
            <span className="text-xl">✈️</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
