
import React from 'react';
import { AircraftSpec, Locale } from '../types';

interface SpecCardProps {
  spec: AircraftSpec;
  locale: Locale;
}

const SpecCard: React.FC<SpecCardProps> = ({ spec, locale }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border-2 border-sky-100 shadow-xl transition-all hover:translate-y-[-5px] hover:shadow-2xl group">
      <div className="flex items-center gap-4 mb-3">
        <div className="text-4xl bg-sky-100 p-3 rounded-2xl group-hover:scale-110 transition-transform">
          {spec.icon}
        </div>
        <div>
          <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest">{spec.label[locale]}</h3>
          <p className="text-xl font-black text-slate-800">{spec.value[locale]}</p>
        </div>
      </div>
      <p className="text-sm text-slate-600 font-medium bg-sky-50/50 p-3 rounded-xl border border-sky-50">
        {spec.description[locale]}
      </p>
    </div>
  );
};

export default SpecCard;
