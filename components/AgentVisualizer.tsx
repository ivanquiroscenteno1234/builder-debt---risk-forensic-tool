import React from 'react';
import { AgentActivity } from '../types';

interface AgentVisualizerProps {
    activities: AgentActivity[];
}

const AgentVisualizer: React.FC<AgentVisualizerProps> = ({ activities }) => {
    return (
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Live Investigative Team</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Real-time multi-agent activity</p>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-black text-blue-400 uppercase">Live Feed</span>
                </div>
            </div>

            <div className="space-y-4">
                {activities.map((agent) => (
                    <div
                        key={agent.id}
                        className={`relative p-4 rounded-2xl border transition-all duration-500 overflow-hidden group ${agent.status === 'searching' || agent.status === 'analyzing'
                                ? 'bg-blue-500/5 border-blue-500/30 ring-1 ring-blue-500/20'
                                : agent.status === 'complete'
                                    ? 'bg-emerald-500/5 border-emerald-500/20'
                                    : agent.status === 'error'
                                        ? 'bg-rose-500/5 border-rose-500/20'
                                        : 'bg-slate-950/40 border-slate-800'
                            }`}
                    >
                        {/* Background Glow */}
                        {(agent.status === 'searching' || agent.status === 'analyzing') && (
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-transparent animate-shimmer" />
                        )}

                        <div className="flex items-center justify-between relative z-10">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 ${agent.status === 'searching' || agent.status === 'analyzing'
                                        ? 'bg-blue-500/20 border-blue-500/40 shadow-lg shadow-blue-500/20'
                                        : agent.status === 'complete'
                                            ? 'bg-emerald-500/20 border-emerald-500/40'
                                            : 'bg-slate-800 border-slate-700'
                                    }`}>
                                    {agent.status === 'complete' ? (
                                        <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : agent.status === 'error' ? (
                                        <svg className="w-4 h-4 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    ) : (
                                        <div className={`w-2 h-2 rounded-full ${agent.status === 'searching' || agent.status === 'analyzing' ? 'bg-blue-400 animate-pulse' : 'bg-slate-600'
                                            }`} />
                                    )}
                                </div>
                                <div>
                                    <h4 className="text-[11px] font-black text-white uppercase tracking-wider">{agent.name}</h4>
                                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{agent.role}</p>
                                </div>
                            </div>

                            <div className="text-right">
                                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md border ${agent.status === 'searching' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                                        agent.status === 'analyzing' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' :
                                            agent.status === 'complete' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                                                agent.status === 'error' ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' :
                                                    'bg-slate-800 border-slate-700 text-slate-500'
                                    }`}>
                                    {agent.status}
                                </span>
                                {agent.task && (
                                    <div className="text-[10px] text-slate-400 mt-2 font-medium italic animate-in fade-in duration-500">
                                        {agent.task}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center gap-3 p-3 bg-slate-950/40 rounded-xl border border-slate-800">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                        <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div className="flex-1">
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000"
                                style={{ width: `${(activities.filter(a => a.status === 'complete').length / activities.length) * 100}%` }}
                            />
                        </div>
                        <div className="flex justify-between mt-2">
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Team Progress</span>
                            <span className="text-[8px] font-black text-indigo-400 uppercase">
                                {Math.round((activities.filter(a => a.status === 'complete').length / activities.length) * 100)}% Verified
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentVisualizer;
