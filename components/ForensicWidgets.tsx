
import React from 'react';
import { ForensicStats } from '../types';

interface ForensicWidgetsProps {
  stats: ForensicStats;
  onDrillDown: (category: string) => void;
}

const InfoIcon: React.FC<{ text: string }> = ({ text }) => (
  <div className="group relative">
    <button className="w-4 h-4 rounded-full border border-slate-700 text-slate-500 text-[10px] flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors">
      ?
    </button>
    <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-800 border border-slate-700 rounded-lg text-[10px] text-slate-300 invisible group-hover:visible z-50 shadow-2xl">
      {text}
    </div>
  </div>
);

const ForensicWidgets: React.FC<ForensicWidgetsProps> = ({ stats, onDrillDown }) => {
  const releaseRatio = stats.deedsOfTrustCount > 0 
    ? (stats.releasesCount / stats.deedsOfTrustCount).toFixed(2) 
    : '1.00';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div 
        onClick={() => onDrillDown('Debt')}
        className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative cursor-pointer hover:border-blue-600/50 transition-all group/card"
      >
        <div className="absolute top-4 right-4">
          <InfoIcon text="The ratio of recorded Releases vs. Deeds of Trust. A low ratio (< 0.50) indicates debt is being stacked without being paid off." />
        </div>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 group-hover/card:text-blue-400 transition-colors">Debt-to-Release Ratio</div>
        <div className="flex items-end gap-2">
          <span className={`text-2xl font-bold ${Number(releaseRatio) < 0.5 ? 'text-rose-500' : 'text-emerald-400'}`}>
            {releaseRatio}
          </span>
          <span className="text-xs text-slate-500 mb-1">/ 1.00</span>
        </div>
        <div className="mt-3 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
          <div 
            className={`h-full ${Number(releaseRatio) < 0.5 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
            style={{ width: `${Math.min(100, Number(releaseRatio) * 100)}%` }} 
          />
        </div>
        <div className="mt-4 text-[9px] font-bold text-blue-500 opacity-0 group-hover/card:opacity-100 uppercase tracking-widest">Click for Audit Trail</div>
      </div>

      <div 
        onClick={() => onDrillDown('LTV')}
        className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative cursor-pointer hover:border-blue-600/50 transition-all group/card"
      >
        <div className="absolute top-4 right-4">
          <InfoIcon text="Estimated Loan-to-Value based on recorded debt vs. estimated market value. Levels above 85% signal high leverage risk." />
        </div>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 group-hover/card:text-blue-400 transition-colors">LTV Pulse (Leverage)</div>
        <div className="flex items-end gap-2">
          <span className={`text-2xl font-bold ${stats.estimatedLTV > 80 ? 'text-rose-500' : 'text-blue-400'}`}>
            {stats.estimatedLTV}%
          </span>
        </div>
        <div className="mt-3 text-[10px] text-slate-400">
          Estimated {stats.estimatedLTV > 80 ? 'Over-leveraged' : 'Market Standard'}
        </div>
        <div className="mt-4 text-[9px] font-bold text-blue-500 opacity-0 group-hover/card:opacity-100 uppercase tracking-widest">See Leverage Mapping</div>
      </div>

      <div 
        onClick={() => onDrillDown('Payment')}
        className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative cursor-pointer hover:border-blue-600/50 transition-all group/card"
      >
        <div className="absolute top-4 right-4">
          <InfoIcon text="The average time lag (in days) between a builder taking out a loan and recording a satisfaction/release." />
        </div>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 group-hover/card:text-blue-400 transition-colors">Payment Pulse (Lag)</div>
        <div className="flex items-end gap-2">
          <span className={`text-2xl font-bold ${stats.avgDaysToRelease > 200 ? 'text-amber-500' : 'text-slate-200'}`}>
            {stats.avgDaysToRelease}
          </span>
          <span className="text-xs text-slate-500 mb-1 font-medium">DAYS</span>
        </div>
        <div className="mt-3 text-[10px] text-slate-400">
          Avg time to record release
        </div>
        <div className="mt-4 text-[9px] font-bold text-blue-500 opacity-0 group-hover/card:opacity-100 uppercase tracking-widest">Examine Filing Lag</div>
      </div>

      <div 
        onClick={() => onDrillDown('Churn')}
        className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden cursor-pointer hover:border-blue-600/50 transition-all group/card"
      >
        <div className="absolute top-4 right-4 z-10">
          <InfoIcon text="Detects property transfers between related LLCs, which can be used to artificially inflate sales volume data." />
        </div>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 group-hover/card:text-blue-400 transition-colors">Internal Churning</div>
        <div className={`text-lg font-bold ${stats.isInternalChurningDetected ? 'text-rose-500' : 'text-slate-400'}`}>
          {stats.isInternalChurningDetected ? 'DETECTED' : 'NOT DETECTED'}
        </div>
        {stats.isInternalChurningDetected && (
          <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full animate-ping" />
        )}
        <div className="mt-3 text-[10px] text-slate-400">
          Subsidiary LLC Transfers
        </div>
        <div className="mt-4 text-[9px] font-bold text-blue-500 opacity-0 group-hover/card:opacity-100 uppercase tracking-widest">Inspect Entities</div>
      </div>
    </div>
  );
};

export default ForensicWidgets;
