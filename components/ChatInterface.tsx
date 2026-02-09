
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

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const aiResponse = await getGeminiResponse(input, locale, history);
    
    setMessages(prev => [...prev, {
      role: 'model',
      content: aiResponse,
      timestamp: new Date()
    }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[550px] bg-white rounded-[2rem] overflow-hidden shadow-2xl border-4 border-sky-200">
      <div className="bg-sky-500 px-6 py-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <span className="text-2xl">👨‍✈️</span>
          <h2 className="font-black text-lg">Captain Sky</h2>
        </div>
        <div className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
          Live Cockpit Chat
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-sky-50/30">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-5 py-3 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-sky-500 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 rounded-tl-none border-2 border-sky-100'
            }`}>
              <p className="text-sm font-medium leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border-2 border-sky-100 rounded-2xl px-4 py-2 flex gap-1">
              <div className="w-2 h-2 bg-sky-300 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-sky-300 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 bg-sky-300 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t-2 border-sky-100">
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={locale === 'zh' ? '問問機長關於飛機的問題...' : 'Ask the Captain about planes...'}
            className="flex-1 bg-sky-50 border-2 border-sky-100 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-sky-400 transition-all font-medium"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-slate-200 text-slate-900 px-6 py-2 rounded-2xl font-black transition-all shadow-md active:scale-95"
          >
            ✈️
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
