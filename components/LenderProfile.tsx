
import React from 'react';
import { Lender } from '../types';

interface LenderProfileProps {
  lenders: Lender[];
}

const LenderProfile: React.FC<LenderProfileProps> = ({ lenders }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden relative">
      <div className="absolute top-4 right-4">
        <div className="relative group">
          <button className="w-4 h-4 rounded-full border border-slate-700 text-slate-500 text-[10px] flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors peer">
            ?
          </button>
          <div className="absolute bottom-full right-0 mb-2 w-56 p-2 bg-slate-800 border border-slate-700 rounded-lg text-[10px] text-slate-300 invisible group-hover:visible z-50 shadow-2xl">
            Identifies the profile of the builder's capital sources. A pivot toward "Private" or "Hard Money" lenders is often a precursor to financial insolvency.
          </div>
        </div>
      </div>
      <div className="px-6 py-4 border-b border-slate-800">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest">Lender Exposure Profile</h3>
      </div>
      <div className="divide-y divide-slate-800">
        {lenders.length > 0 ? lenders.map((lender, idx) => (
          <div key={idx} className="px-6 py-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors">
            <div>
              <div className="font-semibold text-slate-200">{lender.name}</div>
              <div className={`text-[10px] font-bold uppercase ${
                lender.tier === 'Tier 1' ? 'text-blue-400' : 
                lender.tier === 'Private' ? 'text-amber-500' : 
                'text-slate-500'
              }`}>
                {lender.tier}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Estimated Exposure</div>
              <div className="text-sm font-mono text-slate-300">{lender.exposureEstimate}</div>
            </div>
          </div>
        )) : (
          <div className="p-6 text-center text-slate-500 text-xs italic">
            No specific lender data identified in current forensic scan.
          </div>
        )}
      </div>
    </div>
  );
};

export default LenderProfile;
