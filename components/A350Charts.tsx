
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell
} from 'recharts';
import { COMPARISON_DATA } from '../constants';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const isSpeed = payload[0].dataKey === 'speed';
    const mach = (payload[0].value / 1062).toFixed(2); // Rough Mach at cruise altitude
    return (
      <div className="bg-white p-4 rounded-2xl shadow-2xl border-2 border-sky-100">
        <p className="text-slate-800 font-black mb-1">{label}</p>
        <p className="text-sky-600 font-bold">
          {payload[0].value} {isSpeed ? 'km/h' : payload[0].dataKey === 'range' ? 'km' : 'Seats'}
        </p>
        {isSpeed && <p className="text-slate-400 text-xs font-bold mt-1">Approx. Mach {mach}</p>}
      </div>
    );
  }
  return null;
};

const A350Charts: React.FC = () => {
  const speedData = [...COMPARISON_DATA].sort((a, b) => b.speed - a.speed);
  const rangeData = [...COMPARISON_DATA].sort((a, b) => b.range - a.range);

  const getPlaneColor = (name: string) => {
    switch (name) {
      case 'Concorde': return '#1E293B'; // Deep Slate for the Mach legend
      case 'A350-1000': return '#0EA5E9';
      case '777-300ER': return '#F97316';
      case '747-400': return '#9333EA';
      case 'A380-800': return '#F43F5E';
      case '787-10': return '#059669';
      default: return '#CBD5E1';
    }
  };

  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Distance Chart */}
        <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-2xl border-2 border-sky-50 h-[480px] flex flex-col">
          <h3 className="text-xs font-black text-slate-400 uppercase mb-8 tracking-[0.2em] text-center shrink-0">
            Adventure Distance / 探險飛行距離 (km)
          </h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rangeData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight="900" interval={0} angle={-15} textAnchor="end" height={60} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8FAFC' }} />
                <Bar dataKey="range" radius={[14, 14, 0, 0]}>
                  {rangeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getPlaneColor(entry.name)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Capacity Chart */}
        <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-2xl border-2 border-sky-50 h-[480px] flex flex-col">
          <h3 className="text-xs font-black text-slate-400 uppercase mb-8 tracking-[0.2em] text-center shrink-0">
            Passenger Party Size / 飛機大派對 (Seats)
          </h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COMPARISON_DATA} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={10} width={90} fontWeight="900" />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8FAFC' }} />
                <Bar dataKey="capacity" radius={[0, 14, 14, 0]}>
                  {COMPARISON_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getPlaneColor(entry.name)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Speed Chart - Highlighted */}
      <div className="bg-white p-10 md:p-12 rounded-[4rem] shadow-2xl border-4 border-yellow-400/30 h-[520px] max-w-5xl mx-auto relative overflow-hidden flex flex-col">
        <div className="absolute -top-10 -right-10 text-9xl text-yellow-100 font-black opacity-30 select-none pointer-events-none">SUPERSONIC</div>
        <h3 className="text-sm font-black text-slate-500 uppercase mb-10 tracking-[0.3em] text-center flex items-center justify-center gap-3 shrink-0">
          ⚡ Sprint Speed / 衝刺速度對決 (km/h) ⚡
        </h3>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={speedData}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} fontWeight="900" interval={0} angle={-10} textAnchor="end" height={60} />
              <YAxis hide domain={[0, 2400]} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8FAFC' }} />
              <Bar dataKey="speed" radius={[16, 16, 0, 0]}>
                {speedData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={getPlaneColor(entry.name)} 
                    opacity={index === 0 ? 1 : 0.7}
                    className={index === 0 ? "animate-pulse" : ""}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 flex justify-center items-center gap-4 shrink-0">
          <span className="text-xs font-black bg-slate-900 text-yellow-400 px-3 py-1 rounded-full animate-pulse">SUPERSONIC!</span>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest italic">
            * Concorde literally broke the sound barrier!
          </p>
        </div>
      </div>
    </div>
  );
};

export default A350Charts;
