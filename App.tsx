
import React, { useState } from 'react';
import { A350_1000_SPECS, B777_300ER_SPECS, RIVALRY_INSIGHTS } from './constants';
import { Locale } from './types';
import SpecCard from './components/SpecCard';
import A350Charts from './components/A350Charts';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>('zh');
  const [activePlane, setActivePlane] = useState<'a350' | 'b777' | 'both'>('both');

  const t = {
    title: { zh: '空中探險家學院', en: 'Sky Explorer Academy' },
    subtitle: { zh: 'A350-1000 與 777-300ER 的頂尖對決', en: 'A350-1000 vs 777-300ER Super Showdown' },
    desc: { 
      zh: '歡迎來到藍天課堂！今天我們要來認識兩位天空中的超級巨人。', 
      en: 'Welcome to our classroom in the sky! Let\'s learn about two giant mechanical birds.' 
    },
    btnBoth: { zh: '雙機大對決', en: 'See Both' },
    analysis: { zh: '機長深度分析', en: 'Captain\'s Analysis' },
    chatTitle: { zh: '問問機長 Captain Sky', en: 'Ask Captain Sky' }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-100 to-white pb-20 font-sans selection:bg-yellow-200 selection:text-slate-900 overflow-x-hidden">
      
      {/* Language Toggle & Nav */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white/90 backdrop-blur-xl px-6 py-3 rounded-full shadow-2xl border border-white">
        <button 
          onClick={() => setLocale('zh')} 
          className={`text-xs font-black px-3 py-1 rounded-full transition-all ${locale === 'zh' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-sky-500'}`}
        >
          繁體中文
        </button>
        <div className="w-px h-4 bg-slate-200" />
        <button 
          onClick={() => setLocale('en')} 
          className={`text-xs font-black px-3 py-1 rounded-full transition-all ${locale === 'en' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-sky-500'}`}
        >
          ENGLISH
        </button>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-4 text-center relative">
        {/* Animated Clouds Background */}
        <div className="absolute top-20 left-10 animate-bounce [animation-duration:5s] text-6xl opacity-30">☁️</div>
        <div className="absolute top-40 right-20 animate-bounce [animation-duration:7s] text-5xl opacity-40">☁️</div>
        <div className="absolute bottom-0 left-1/4 animate-pulse text-4xl opacity-20">☁️</div>

        <div className="max-w-4xl mx-auto relative">
          <div className="inline-block bg-yellow-400 text-slate-900 text-xs font-black px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest shadow-lg">
            Aviation Academy ✈️
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-4 text-slate-900 tracking-tight leading-tight">
            {t.title[locale]}
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-sky-700 mb-6 italic">
            {t.subtitle[locale]}
          </h2>
          <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.desc[locale]}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setActivePlane('both')}
              className={`px-8 py-4 rounded-3xl font-black text-sm transition-all shadow-xl active:scale-95 ${activePlane === 'both' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'}`}
            >
              {t.btnBoth[locale]}
            </button>
            <button 
              onClick={() => setActivePlane('a350')}
              className={`px-8 py-4 rounded-3xl font-black text-sm transition-all shadow-xl active:scale-95 ${activePlane === 'a350' ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}
            >
              Airbus A350-1000
            </button>
            <button 
              onClick={() => setActivePlane('b777')}
              className={`px-8 py-4 rounded-3xl font-black text-sm transition-all shadow-xl active:scale-95 ${activePlane === 'b777' ? 'bg-orange-500 text-white' : 'bg-white text-slate-600'}`}
            >
              Boeing 777-300ER
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Specs Display */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* A350 Side */}
            {(activePlane === 'both' || activePlane === 'a350') && (
              <div className="animate-in fade-in slide-in-from-left duration-700">
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl">🇪🇺</span>
                  <h3 className="text-3xl font-black text-sky-700 italic">Airbus A350-1000</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {A350_1000_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}

            {/* B777 Side */}
            {(activePlane === 'both' || activePlane === 'b777') && (
              <div className="animate-in fade-in slide-in-from-right duration-700">
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl">🇺🇸</span>
                  <h3 className="text-3xl font-black text-orange-600 italic">Boeing 777-300ER</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {B777_300ER_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Charts & Visuals */}
        <section className="mb-24 bg-white/40 p-10 rounded-[3rem] border-2 border-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter">
              {locale === 'zh' ? '大數據小遊戲' : 'The Big Data Game'}
            </h2>
          </div>
          <A350Charts />
        </section>

        {/* Rivalry Insights & Chat */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-start">
          <section className="bg-sky-600 text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-8xl opacity-10 pointer-events-none italic font-black">?</div>
            <h2 className="text-4xl font-black mb-10 flex items-center gap-4">
              <span className="bg-white text-sky-600 w-12 h-12 rounded-2xl flex items-center justify-center">🔍</span>
              {t.analysis[locale]}
            </h2>
            <div className="space-y-8">
              {RIVALRY_INSIGHTS.map((insight, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                  <h3 className="text-xl font-bold mb-3 text-yellow-300">{insight.title[locale]}</h3>
                  <p className="text-sky-50 leading-relaxed font-medium">{insight.text[locale]}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="chat">
            <h2 className="text-4xl font-black text-slate-800 mb-10 flex items-center gap-4">
              <span className="bg-yellow-400 text-slate-900 w-12 h-12 rounded-2xl flex items-center justify-center">💬</span>
              {t.chatTitle[locale]}
            </h2>
            <ChatInterface locale={locale} />
          </section>
        </div>
      </main>

      <footer className="mt-32 border-t-2 border-sky-100 pt-16 pb-12 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-6 mb-8 text-4xl grayscale opacity-50 hover:grayscale-0 transition-all">
            <span>✈️</span><span>☁️</span><span>🌞</span><span>🌎</span>
          </div>
          <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">
            {locale === 'zh' ? '空中探險家學院 © 2024' : 'Sky Explorer Academy © 2024'}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
