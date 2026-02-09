
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell
} from 'recharts';
import { COMPARISON_DATA } from '../constants';

const A350Charts: React.FC = () => {
  const chartData = COMPARISON_DATA;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-sky-50 h-[400px]">
        <h3 className="text-sm font-black text-slate-400 uppercase mb-6 tracking-widest">
          Who flies furthest? / 誰飛得最遠？
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight="bold" />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: '#F1F5F9' }}
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}
            />
            <Bar dataKey="range" radius={[10, 10, 0, 0]}>
              {chartData.map((entry, index) => {
                let color = '#CBD5E1';
                if (entry.name === 'A350-1000') color = '#0EA5E9';
                if (entry.name === '777-300ER') color = '#F97316';
                return <Cell key={`cell-${index}`} fill={color} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-sky-50 h-[400px]">
        <h3 className="text-sm font-black text-slate-400 uppercase mb-6 tracking-widest">
          The Big School Bus / 載客量比一比
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={chartData} layout="vertical">
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={80} fontWeight="bold" />
            <Tooltip 
              cursor={{ fill: '#F1F5F9' }}
              contentStyle={{ borderRadius: '16px', border: 'none' }}
            />
            <Bar dataKey="capacity" radius={[0, 10, 10, 0]}>
              {chartData.map((entry, index) => {
                let color = '#CBD5E1';
                if (entry.name === 'A350-1000') color = '#0EA5E9';
                if (entry.name === '777-300ER') color = '#F97316';
                return <Cell key={`cell-${index}`} fill={color} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default A350Charts;
