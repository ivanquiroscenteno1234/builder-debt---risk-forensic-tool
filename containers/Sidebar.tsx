
import React from 'react';
import { HistoryItem } from '../types';
import { getRiskColor, getRiskBg } from '../utils/utils';

interface SidebarProps {
  history: HistoryItem[];
  onHistoryItemClick: (builderName: string, location: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ history, onHistoryItemClick }) => {
  return (
    <aside className="w-full lg:w-80 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/40">
          F
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-100">ForensicRisk</h1>
          <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Debt Intelligence</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-1">Forensic History</h2>
        {history.length === 0 ? (
          <div className="p-4 bg-slate-950/50 rounded-xl border border-dashed border-slate-800 text-center">
            <p className="text-xs text-slate-500">Scan index empty</p>
          </div>
        ) : (
          <div className="space-y-2">
            {history.map((item) => (
              <button
                key={item.id}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-800 group"
                onClick={() => onHistoryItemClick(item.builderName, item.location)}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-sm text-slate-300 truncate">{item.builderName}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded bg-opacity-10 uppercase ${getRiskColor(item.riskLevel)} ${getRiskBg(item.riskLevel).replace('bg-', 'bg-opacity-10 bg-')}`}>
                    {item.riskLevel}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 truncate uppercase tracking-tight">{item.location}</div>
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="mt-10 p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
        <h3 className="text-[10px] font-bold text-blue-400 mb-2 uppercase tracking-widest">Forensic Tip</h3>
        <p className="text-xs text-slate-400 leading-relaxed italic">
          The AI researches the corporate hierarchy to find filings under hidden subsidiary LLCs.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;