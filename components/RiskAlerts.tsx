
import React from 'react';
import { RedFlag } from '../types';

interface RiskAlertsProps {
  flags: RedFlag[];
}

const RiskAlerts: React.FC<RiskAlertsProps> = ({ flags }) => {
  if (!flags || flags.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Forensic Risk Alerts</h3>
      {flags.map((flag, idx) => (
        <div 
          key={idx} 
          className={`p-4 rounded-xl border flex gap-4 animate-pulse-once ${
            flag.type === 'Critical' 
              ? 'bg-rose-950/20 border-rose-900/50 text-rose-200' 
              : flag.type === 'Warning'
              ? 'bg-amber-950/20 border-amber-900/50 text-amber-200'
              : 'bg-blue-950/20 border-blue-900/50 text-blue-200'
          }`}
        >
          <div className="mt-0.5 flex-shrink-0">
            {flag.type === 'Critical' && (
              <svg className="w-5 h-5 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            )}
            {flag.type === 'Warning' && (
              <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            )}
            {flag.type === 'Info' && (
              <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <div>
            <div className="font-bold text-xs uppercase tracking-wider mb-1">{flag.title}</div>
            <p className="text-[11px] opacity-70 leading-relaxed font-medium">{flag.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RiskAlerts;
