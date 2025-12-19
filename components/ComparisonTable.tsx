
import React from 'react';
import { ComparisonData } from '../types';

interface ComparisonTableProps {
  data: ComparisonData[];
}

const ComparisonTable: React.FC<ComparisonTableProps> = ({ data }) => {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative">
      <div className="absolute top-4 right-4">
        <div className="relative group">
          <button className="w-4 h-4 rounded-full border border-slate-700 text-slate-500 text-[10px] flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors peer">
            ?
          </button>
          <div className="absolute bottom-full right-0 mb-2 w-56 p-2 bg-slate-800 border border-slate-700 rounded-lg text-[10px] text-slate-300 invisible group-hover:visible z-50 shadow-2xl">
            Compares builder-specific performance metrics against the rolling 12-month average for all active builders in the target county.
          </div>
        </div>
      </div>
      <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/50">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Local Forensic Benchmarks</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Metric</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Builder Value</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">County Avg</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 text-xs font-medium text-slate-300">{row.metric}</td>
                <td className="px-6 py-4 text-xs font-bold text-blue-400">{row.builderValue}</td>
                <td className="px-6 py-4 text-xs text-slate-500 font-mono">{row.countyAvg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonTable;
