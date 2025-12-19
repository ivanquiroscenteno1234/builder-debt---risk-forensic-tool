
import React from 'react';
import { EvidenceItem } from '../types';

interface ForensicModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
  evidence: EvidenceItem[];
  builderName: string;
}

const ForensicModal: React.FC<ForensicModalProps> = ({ isOpen, onClose, category, evidence, builderName }) => {
  if (!isOpen) return null;

  const filteredEvidence = evidence.filter(e => e.category.toLowerCase().includes(category.toLowerCase()));

  const getCategoryTitle = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'debt': return 'Debt-to-Release Audit Trail';
      case 'ltv': return 'Loan-to-Value Pulse Evidence';
      case 'payment': return 'Payment Lag Forensic Log';
      case 'churn': return 'Subsidiary Entity Churn Log';
      case 'pillar-legal': return 'Legal & Default Audit';
      case 'pillar-market': return 'Market Presence Evidence';
      case 'pillar-financial': return 'Financial Health Drill-Down';
      default: return 'Forensic Evidence Log';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{getCategoryTitle(category)}</h3>
            <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">Builder: {builderName}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-xl transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="bg-blue-950/20 border border-blue-900/50 p-4 rounded-xl">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Evidence Documentation</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Specific findings used to verify the risk profile. Click "View Backup" for direct document tracing.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Raw Finding Log</h4>
            {filteredEvidence.length > 0 ? (
              filteredEvidence.map((item, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div className="text-[10px] font-mono text-slate-500 uppercase">{item.date || 'Record'}</div>
                    {item.documentUrl && (
                      <a 
                        href={item.documentUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[9px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-widest flex items-center gap-1"
                      >
                        View Backup
                        <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-200 mb-1">{item.title}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center bg-slate-950 border border-dashed border-slate-800 rounded-2xl">
                <p className="text-sm text-slate-500 italic">No traceable backup found for this category in current index.</p>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 bg-slate-950/50 rounded-b-3xl">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-xl transition-all"
          >
            Close Audit Log
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForensicModal;
