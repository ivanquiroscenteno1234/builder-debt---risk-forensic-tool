
import React from 'react';
import { RiskPillar } from '../types';

interface PillarBreakdownProps {
  pillars: {
    marketPresence: RiskPillar;
    legalCompliance: RiskPillar;
    financialHealth: RiskPillar;
  };
  onDrillDown: (category: string) => void;
}

const PillarInfo: React.FC<{ text: string }> = ({ text }) => (
  <div className="relative group/info">
    <button className="w-3.5 h-3.5 rounded-full border border-slate-700 text-slate-600 text-[9px] flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors">
      ?
    </button>
    <div className="absolute bottom-full right-0 mb-2 w-40 p-2 bg-slate-800 border border-slate-700 rounded-lg text-[9px] text-slate-300 invisible group-hover/info:visible z-50 shadow-2xl normal-case tracking-normal">
      {text}
    </div>
  </div>
);

const PillarBreakdown: React.FC<PillarBreakdownProps> = ({ pillars, onDrillDown }) => {
  const getPillarExplanation = (name: string) => {
    switch (name) {
      case 'Market Presence': return "Based on Grantor Deed volume and local site activity.";
      case 'Debt Compliance': return "Evaluation of Notices of Default and Trustee filings.";
      case 'Leverage Pulse': return "A real-time mapping of total recorded debt vs. asset value.";
      default: return "";
    }
  };

  const getDrilldownCat = (name: string) => {
    switch (name) {
      case 'Market Presence': return "Pillar-Market";
      case 'Debt Compliance': return "Pillar-Legal";
      case 'Leverage Pulse': return "Pillar-Financial";
      default: return "";
    }
  };

  const items = [pillars.marketPresence, pillars.legalCompliance, pillars.financialHealth];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((pillar, idx) => (
        <div 
          key={idx} 
          onClick={() => onDrillDown(getDrilldownCat(pillar.name))}
          className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl relative cursor-pointer hover:border-blue-500 transition-all group/pillar"
        >
          <div className="absolute top-4 right-4">
            <PillarInfo text={getPillarExplanation(pillar.name)} />
          </div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover/pillar:text-blue-400">{pillar.name}</h3>
            <span className={`text-lg font-bold ${pillar.score > 70 ? 'text-emerald-500' : pillar.score > 40 ? 'text-amber-500' : 'text-rose-500'}`}>
              {pillar.score}%
            </span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mb-4">
            <div 
              className={`h-full transition-all duration-1000 ${pillar.score > 70 ? 'bg-emerald-500' : pillar.score > 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
              style={{ width: `${pillar.score}%` }}
            />
          </div>
          <ul className="space-y-2">
            {pillar.details.map((detail, i) => (
              <li key={i} className="flex items-start text-[11px] text-slate-400 font-medium">
                <span className="mr-2 text-blue-500">›</span>
                {detail}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default PillarBreakdown;
