
import React, { useState } from 'react';
import { ReasoningStep } from '../types';

interface ReasoningChainProps {
    steps: ReasoningStep[];
}

const ReasoningChain: React.FC<ReasoningChainProps> = ({ steps }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showThoughts, setShowThoughts] = useState<number | null>(null);

    if (!steps || steps.length === 0) return null;

    return (
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300">
            {/* ... (Header remains similar but I'll add a subtle indicator) */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors group"
            >
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <h3 className="font-bold text-slate-200">AI Reasoning Chain</h3>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Audit Traceability Enabled</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center -space-x-2">
                        {Array.from(new Set(steps.map(s => s.model).filter(Boolean))).map((m, i) => (
                            <div key={i} className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center" title={`Model: ${m}`}>
                                <span className="text-[8px] font-black text-blue-400">{(m as string)?.includes('flash') ? 'F' : 'P'}</span>
                            </div>
                        ))}
                    </div>
                    <div className="px-3 py-1 bg-slate-800 rounded-full text-[10px] font-bold text-slate-400 border border-slate-700 uppercase">
                        {steps.length} Stages
                    </div>
                </div>
            </button>

            {isExpanded && (
                <div className="p-6 border-t border-slate-800 bg-slate-950/30">
                    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500/50 before:via-slate-700 before:to-transparent">
                        {steps.map((step, idx) => (
                            <div key={idx} className="relative flex items-start gap-6 group">
                                <div className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-all duration-300 ${step.confidence >= 90 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_-5px_#10b981]' :
                                    step.confidence >= 70 ? 'bg-blue-500/10 border-blue-500/50 text-blue-400' :
                                        'bg-slate-800 border-slate-700 text-slate-500'
                                    }`}>
                                    {step.step}
                                </div>
                                <div className="flex-1 pb-2">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-slate-300 text-xs uppercase tracking-wider">{step.action}</span>
                                            {step.model && (
                                                <span className="text-[8px] px-1.5 py-0.5 bg-slate-800 text-slate-500 rounded border border-slate-700 font-mono">
                                                    {step.model}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-[10px] font-medium text-slate-500 group-hover:text-slate-400 transition-colors">
                                            {new Date(step.timestamp).toLocaleTimeString()}
                                        </span>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-slate-700 transition-all duration-300 shadow-sm relative overflow-hidden">
                                        <p className="text-sm text-slate-400 leading-relaxed italic mb-3">"{step.finding}"</p>

                                        {step.thoughts && (
                                            <div className="mt-3 pt-3 border-t border-slate-800/50">
                                                <button
                                                    onClick={() => setShowThoughts(showThoughts === idx ? null : idx)}
                                                    className="text-[9px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-widest flex items-center gap-1.5"
                                                >
                                                    <svg className={`w-3 h-3 transition-transform ${showThoughts === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                    {showThoughts === idx ? 'Hide Internal Logic' : 'View Internal Logic'}
                                                </button>
                                                {showThoughts === idx && (
                                                    <div className="mt-2 p-3 bg-slate-950/50 rounded-lg text-[11px] text-slate-500 font-mono leading-relaxed max-h-40 overflow-y-auto border border-slate-800/30">
                                                        {step.thoughts}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <div className="flex items-center justify-between mt-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                                <span className="text-[10px] font-bold text-slate-500 uppercase">Verification Confidence</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-20 h-1 rounded-full bg-slate-800 overflow-hidden">
                                                    <div
                                                        className={`h-full transition-all duration-1000 ${step.confidence >= 90 ? 'bg-emerald-500' :
                                                            step.confidence >= 70 ? 'bg-blue-500' :
                                                                'bg-amber-500'
                                                            }`}
                                                        style={{ width: `${step.confidence}%` }}
                                                    />
                                                </div>
                                                <span className={`text-[10px] font-bold ${step.confidence >= 90 ? 'text-emerald-400' :
                                                    step.confidence >= 70 ? 'text-blue-400' :
                                                        'text-amber-400'
                                                    }`}>
                                                    {step.confidence}%
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReasoningChain;
