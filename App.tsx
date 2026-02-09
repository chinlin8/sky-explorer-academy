
import React, { useState } from 'react';
import { A350_1000_SPECS, CONCORDE_SPECS, B777_300ER_SPECS, B747_400_SPECS, A380_800_SPECS, B787_10_SPECS, RIVALRY_INSIGHTS } from './constants';
import { Locale } from './types';
import SpecCard from './components/SpecCard';
import A350Charts from './components/A350Charts';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>('zh');
  const [activePlane, setActivePlane] = useState<'a350' | 'concorde' | 'b777' | 'b747' | 'a380' | 'b787' | 'all'>('all');

  const t = {
    title: { zh: '空中探險家學院', en: 'Sky Explorer Academy' },
    subtitle: { zh: '藍天巨人的頂尖對決', en: 'The Ultimate Showdown of Sky Giants' },
    desc: { 
      zh: '歡迎來到藍天課堂！今天我們要來認識六位天空中的傳奇英雄。', 
      en: 'Welcome to our classroom in the sky! Let\'s learn about six legendary heroes of the clouds.' 
    },
    btnAll: { zh: '全機型對比', en: 'See All' },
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
      <header className="pt-32 pb-16 px-4 text-center relative">
        <div className="absolute top-20 left-10 animate-bounce [animation-duration:5s] text-6xl opacity-30">☁️</div>
        <div className="absolute top-40 right-20 animate-bounce [animation-duration:7s] text-5xl opacity-40">☁️</div>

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

          <div className="flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
            <button 
              onClick={() => setActivePlane('all')}
              className={`px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg active:scale-95 ${activePlane === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'}`}
            >
              {t.btnAll[locale]}
            </button>
            <button 
              onClick={() => setActivePlane('concorde')}
              className={`px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg active:scale-95 ${activePlane === 'concorde' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600'}`}
            >
              Concorde 🚀
            </button>
            <button 
              onClick={() => setActivePlane('a350')}
              className={`px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg active:scale-95 ${activePlane === 'a350' ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}
            >
              A350
            </button>
            <button 
              onClick={() => setActivePlane('b777')}
              className={`px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg active:scale-95 ${activePlane === 'b777' ? 'bg-orange-500 text-white' : 'bg-white text-slate-600'}`}
            >
              777
            </button>
            <button 
              onClick={() => setActivePlane('b747')}
              className={`px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg active:scale-95 ${activePlane === 'b747' ? 'bg-purple-600 text-white' : 'bg-white text-slate-600'}`}
            >
              747
            </button>
            <button 
              onClick={() => setActivePlane('a380')}
              className={`px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg active:scale-95 ${activePlane === 'a380' ? 'bg-rose-500 text-white' : 'bg-white text-slate-600'}`}
            >
              A380
            </button>
            <button 
              onClick={() => setActivePlane('b787')}
              className={`px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg active:scale-95 ${activePlane === 'b787' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600'}`}
            >
              787
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Specs Display */}
        <section className="mb-24">
          <div className={`grid grid-cols-1 ${activePlane === 'all' ? 'lg:grid-cols-6' : 'lg:grid-cols-1 max-w-4xl mx-auto'} gap-4`}>
            
            {/* Concorde Section */}
            {(activePlane === 'all' || activePlane === 'concorde') && (
              <div className="animate-in fade-in slide-in-from-bottom duration-500 border-2 border-slate-900/10 rounded-[2rem] p-2 bg-slate-50/50">
                <div className="flex items-center gap-2 mb-4 bg-slate-800 p-3 rounded-xl border border-slate-900 shadow-xl">
                  <span className="text-2xl animate-pulse">🚀</span>
                  <h3 className="text-lg font-black text-white italic">Concorde</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {CONCORDE_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}

            {/* A350 Section */}
            {(activePlane === 'all' || activePlane === 'a350') && (
              <div className="animate-in fade-in slide-in-from-bottom duration-500 [animation-delay:100ms]">
                <div className="flex items-center gap-2 mb-4 bg-sky-100/50 p-3 rounded-xl border border-sky-200">
                  <span className="text-2xl">🇪🇺</span>
                  <h3 className="text-lg font-black text-sky-700 italic">A350</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {A350_1000_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}

            {/* B777 Section */}
            {(activePlane === 'all' || activePlane === 'b777') && (
              <div className="animate-in fade-in slide-in-from-bottom duration-500 [animation-delay:200ms]">
                <div className="flex items-center gap-2 mb-4 bg-orange-100/50 p-3 rounded-xl border border-orange-200">
                  <span className="text-2xl">🇺🇸</span>
                  <h3 className="text-lg font-black text-orange-600 italic">777</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {B777_300ER_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}

            {/* B747 Section */}
            {(activePlane === 'all' || activePlane === 'b747') && (
              <div className="animate-in fade-in slide-in-from-bottom duration-500 [animation-delay:300ms]">
                <div className="flex items-center gap-2 mb-4 bg-purple-100/50 p-3 rounded-xl border border-purple-200">
                  <span className="text-2xl">👑</span>
                  <h3 className="text-lg font-black text-purple-700 italic">747</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {B747_400_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}

            {/* A380 Section */}
            {(activePlane === 'all' || activePlane === 'a380') && (
              <div className="animate-in fade-in slide-in-from-bottom duration-500 [animation-delay:400ms]">
                <div className="flex items-center gap-2 mb-4 bg-rose-100/50 p-3 rounded-xl border border-rose-200">
                  <span className="text-2xl">🐘</span>
                  <h3 className="text-lg font-black text-rose-700 italic">A380</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {A380_800_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}

            {/* B787 Section */}
            {(activePlane === 'all' || activePlane === 'b787') && (
              <div className="animate-in fade-in slide-in-from-bottom duration-500 [animation-delay:500ms]">
                <div className="flex items-center gap-2 mb-4 bg-emerald-100/50 p-3 rounded-xl border border-emerald-200">
                  <span className="text-2xl">🌙</span>
                  <h3 className="text-lg font-black text-emerald-700 italic">787</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {B787_10_SPECS.map((spec, idx) => (
                    <SpecCard key={idx} spec={spec} locale={locale} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Charts Section */}
        <section className="mb-24 bg-white/60 backdrop-blur-md p-8 md:p-14 rounded-[4rem] border-4 border-white shadow-2xl">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tighter">
              {locale === 'zh' ? '傳奇數據榜單' : 'The Legendary Scoreboard'}
            </h2>
            <div className="w-24 h-2 bg-yellow-400 mx-auto mt-4 rounded-full" />
          </div>
          <A350Charts />
        </section>

        {/* Insights & Chat */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-start">
          <section className="bg-sky-600 text-white p-10 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 p-12 text-[200px] opacity-10 pointer-events-none italic font-black">?</div>
            <h2 className="text-4xl font-black mb-14 flex items-center gap-5">
              <span className="bg-white text-sky-600 w-16 h-16 rounded-[2rem] flex items-center justify-center shadow-2xl">🔍</span>
              {t.analysis[locale]}
            </h2>
            <div className="space-y-10 relative z-10">
              {RIVALRY_INSIGHTS.map((insight, idx) => (
                <div key={idx} className="bg-white/15 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 hover:bg-white/20 transition-all group">
                  <h3 className="text-2xl font-bold mb-4 text-yellow-300 group-hover:scale-105 transition-transform origin-left">{insight.title[locale]}</h3>
                  <p className="text-xl text-sky-50 leading-relaxed font-medium">{insight.text[locale]}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="chat">
            <h2 className="text-4xl font-black text-slate-800 mb-10 flex items-center gap-5">
              <span className="bg-yellow-400 text-slate-900 w-16 h-16 rounded-[2rem] flex items-center justify-center shadow-2xl">💬</span>
              {t.chatTitle[locale]}
            </h2>
            <ChatInterface locale={locale} />
          </section>
        </div>
      </main>

      <footer className="mt-40 border-t-4 border-sky-100 pt-20 pb-16 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-10 mb-10 text-6xl grayscale opacity-30 hover:grayscale-0 transition-all cursor-default">
            <span>🚀</span><span>✈️</span><span>👑</span><span>🐘</span><span>🌙</span><span>🌎</span>
          </div>
          <p className="text-slate-400 font-black text-sm tracking-[0.3em] uppercase">
            {locale === 'zh' ? '空中探險家學院 © 2024 - 與 Captain Sky 一起飛翔' : 'Sky Explorer Academy © 2024 - Fly High with Captain Sky'}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
