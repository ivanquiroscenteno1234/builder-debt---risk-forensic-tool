
import React from 'react';

interface RiskGaugeProps {
  score: number;
  level: 'Low' | 'Medium' | 'High';
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ score, level }) => {
  const getColor = () => {
    switch (level) {
      case 'Low': return 'text-emerald-500 stroke-emerald-500';
      case 'Medium': return 'text-amber-500 stroke-amber-500';
      case 'High': return 'text-rose-500 stroke-rose-500';
      default: return 'text-slate-600 stroke-slate-600';
    }
  };

  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-900 rounded-2xl shadow-xl border border-slate-800 h-full relative group">
      <div className="absolute top-4 right-4">
        <div className="relative">
          <button className="w-4 h-4 rounded-full border border-slate-700 text-slate-500 text-[10px] flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors peer">
            ?
          </button>
          <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-800 border border-slate-700 rounded-lg text-[10px] text-slate-300 invisible peer-hover:visible z-50 shadow-2xl">
            A weighted composite score from 0-100. Higher scores indicate lower credit risk based on deterministic forensic debt analysis.
          </div>
        </div>
      </div>
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="40"
            fill="none"
            stroke="#1e293b"
            strokeWidth="12"
          />
          <circle
            cx="64"
            cy="64"
            r="40"
            fill="none"
            className={`transition-all duration-1000 ease-out ${getColor().split(' ')[1]}`}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-100">{score}</span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">Risk Score</span>
        </div>
      </div>
      <div className={`mt-4 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${getColor().split(' ')[0]} bg-slate-950 border border-current bg-opacity-20`}>
        {level} RISK PROFILE
      </div>
    </div>
  );
};

export default RiskGauge;
