
import React from 'react';
import { OfficialRecord } from '../types';

interface OfficialRecordsTableProps {
  records: OfficialRecord[];
}

const OfficialRecordsTable: React.FC<OfficialRecordsTableProps> = ({ records }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative">
      <div className="absolute top-4 right-4">
        <div className="relative group">
          <button className="w-4 h-4 rounded-full border border-slate-700 text-slate-500 text-[10px] flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors peer">
            ?
          </button>
          <div className="absolute bottom-full right-0 mb-2 w-56 p-2 bg-slate-800 border border-slate-700 rounded-lg text-[10px] text-slate-300 invisible group-hover:visible z-50 shadow-2xl">
            Verified county documents indexed by Instrument ID. Click "View Source" to see the original record page.
          </div>
        </div>
      </div>

      <div className="px-6 py-5 border-b border-slate-800 bg-slate-950/40 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">Traceable Official Records</h3>
          <p className="text-[10px] text-slate-500 font-mono mt-1 italic">Real-time backup for risk indicators</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-slate-950/60 border-b border-slate-800">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Instrument ID / Date</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Entity Mapping</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Document Type</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Parties</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Document Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            {records.length > 0 ? records.map((record, idx) => (
              <tr key={idx} className="hover:bg-blue-900/10 transition-colors group">
                <td className="px-6 py-4">
                  <div className="text-[10px] font-mono text-blue-500 mb-0.5">{record.instrumentId}</div>
                  <div className="text-[11px] font-bold text-slate-300">{record.date}</div>
                </td>
                <td className="px-6 py-4">
                  <div className={`text-[9px] font-bold px-1.5 py-0.5 rounded inline-block mb-1 ${record.entityType === 'Parent' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                      record.entityType === 'Subsidiary' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                        'bg-slate-800 text-slate-400'
                    }`}>
                    {record.entityType.toUpperCase()}
                  </div>
                  {record.relatedEntityName && (
                    <div className="text-[10px] text-slate-500 truncate max-w-[150px]" title={record.relatedEntityName}>
                      {record.relatedEntityName}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${record.documentType.includes('DEFAULT') ? 'bg-rose-950 text-rose-500 border border-rose-900/50 shadow-lg shadow-rose-900/20' :
                      record.documentType.includes('DEED') ? 'bg-emerald-950 text-emerald-400' :
                        record.documentType.includes('TRUST') ? 'bg-blue-950 text-blue-400' :
                          'bg-slate-800 text-slate-300'
                    }`}>
                    {record.documentType}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-[10px] text-slate-400 tracking-tight">Grantor: <span className="text-slate-200 font-medium">{record.grantor}</span></div>
                  <div className="text-[10px] text-slate-400 tracking-tight mt-1">Grantee: <span className="text-slate-200 font-medium">{record.grantee}</span></div>
                </td>
                <td className="px-6 py-4 text-right">
                  {record.documentUrl ? (
                    record.documentUrl.includes('google.com/search') ? (
                      <a
                        href={record.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-600/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-400 text-[10px] font-bold rounded-lg transition-all active:scale-95 uppercase tracking-widest"
                        title="This is a search link, not a direct document. Click to find relevant records on the web."
                      >
                        Search Records
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        </svg>
                      </a>
                    ) : (
                      <a
                        href={record.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold rounded-lg transition-all shadow-md active:scale-95 uppercase tracking-widest"
                      >
                        View Source
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )
                  ) : (
                    <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">No Link Available</span>
                  )}
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={5} className="px-6 py-20 text-center">
                  <p className="text-sm text-slate-500 italic">Scan pending or no records found.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OfficialRecordsTable;
