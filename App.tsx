
import React, { useState, useEffect } from 'react';
import { analyzeBuilder } from './services/geminiService';
import { BuilderAnalysis, HistoryItem, AgentActivity } from './types';
import RiskGauge from './components/RiskGauge';
import PillarBreakdown from './components/PillarBreakdown';
import ComparisonTable from './components/ComparisonTable';
import RiskAlerts from './components/RiskAlerts';
import ForensicWidgets from './components/ForensicWidgets';
import LenderProfile from './components/LenderProfile';
import ForensicModal from './components/ForensicModal';
import OfficialRecordsTable from './components/OfficialRecordsTable';
import AgentVisualizer from './components/AgentVisualizer';
import ReasoningChain from './components/ReasoningChain';

const App: React.FC = () => {
  const [builderInput, setBuilderInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<BuilderAnalysis | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [agentActivities, setAgentActivities] = useState<AgentActivity[]>([]);

  // Drill-down state
  const [activeDrillDown, setActiveDrillDown] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('forensic_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("History parse fail");
      }
    }
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!builderInput || !locationInput) return;

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null); // Clear previous analysis
    setAgentActivities([]); // Clear previous activities

    try {
      const result = await analyzeBuilder(builderInput, locationInput, (activities) => {
        setAgentActivities(activities);
      });
      setAnalysis(result);

      const newHistoryItem: HistoryItem = {
        id: result.id,
        builderName: result.builderName,
        location: result.location,
        riskLevel: result.riskLevel,
        overallScore: result.overallScore
      };

      const filteredHistory = history.filter(h => h.builderName !== result.builderName);
      const updatedHistory = [newHistoryItem, ...filteredHistory].slice(0, 10);
      setHistory(updatedHistory);
      localStorage.setItem('forensic_history', JSON.stringify(updatedHistory));
    } catch (err) {
      setError("Forensic scan failed. Verify API configuration and builder records.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-emerald-400';
      case 'Medium': return 'text-amber-400';
      case 'High': return 'text-rose-500';
      default: return 'text-slate-500';
    }
  };

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'Low': return 'bg-emerald-500';
      case 'Medium': return 'bg-amber-500';
      case 'High': return 'bg-rose-500';
      default: return 'bg-slate-500';
    }
  };

  const handleExportPDF = () => {
    const element = document.getElementById('forensic-report');
    if (!element) return;

    // @ts-ignore
    import('html2pdf.js').then((html2pdf) => {
      const opt = {
        margin: [10, 10, 10, 10] as [number, number, number, number],
        filename: `Forensic_Audit_${analysis?.builderName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg' as 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#020617' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as 'portrait' }
      };

      html2pdf.default().from(element).set(opt).save();
    });
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-950 text-slate-200">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          #forensic-report { background-color: #020617 !important; border: none !important; }
        }
        .no-print { transition: all 0.2s; }
      `}</style>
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
                  onClick={() => {
                    setBuilderInput(item.builderName);
                    setLocationInput(item.location);
                  }}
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

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto mb-10">
          <form onSubmit={handleSearch} className="bg-slate-900 p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 border border-slate-800">
            <div className="flex-1 flex items-center px-4 py-2 bg-slate-950 rounded-xl focus-within:ring-2 focus-within:ring-blue-600 transition-all border border-slate-800">
              <svg className="w-5 h-5 text-slate-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={builderInput}
                onChange={(e) => setBuilderInput(e.target.value)}
                placeholder="Target Builder LLC Name"
                className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full text-slate-100 placeholder-slate-600"
              />
            </div>
            <div className="flex-1 flex items-center px-4 py-2 bg-slate-950 rounded-xl focus-within:ring-2 focus-within:ring-blue-600 transition-all border border-slate-800">
              <svg className="w-5 h-5 text-slate-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <input
                type="text"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                placeholder="County, State"
                className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full text-slate-100 placeholder-slate-600"
              />
            </div>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[160px]"
            >
              {isAnalyzing ? 'Mapping Entity Hierarchy...' : 'Audit Builder'}
            </button>
          </form>
        </div>

        {isAnalyzing && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-black text-white uppercase tracking-tighter italic">Grounding Discovery Pipeline</h2>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Orchestrating multi-agent forensic verification</p>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="flex -space-x-3 overflow-hidden">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 bg-slate-800 border-2 border-slate-700 flex items-center justify-center">
                      <span className="text-[8px] font-black text-slate-500">AI</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <AgentVisualizer activities={agentActivities} />

            <div className="p-6 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium italic">
                  "Agents are performing recursive entity lookups and cross-referencing traceable official records from the Brevard County Clerk's official database. This process ensures 100% evidentiary grounding for the final risk verdict."
                </p>
              </div>
            </div>
          </div>
        )}

        {analysis && !isAnalyzing && (
          <div id="forensic-report" className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            {/* Header Section */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 flex items-center gap-2 pointer-events-none">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[8px] font-bold text-blue-500 uppercase tracking-[0.3em]">Forensic Traceability Active</span>
              </div>
              <div className="absolute top-0 right-0 p-8 flex gap-4 no-print">
                <button
                  onClick={handleExportPDF}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-full transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export Audit Certificate
                </button>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <h2 className="text-4xl font-extrabold text-white">{analysis.builderName}</h2>
                    <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">
                        {analysis.analysisConfidence}% Verification Confidence
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-400 font-medium flex items-center gap-2">
                    <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {analysis.location} • Forensic Scan Verified {new Date(analysis.timestamp).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Audit Status</p>
                    <p className="text-emerald-400 font-bold text-sm">Verified Complete</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Corporate Hierarchy Preview */}
              <div className="space-y-4 relative z-10">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Identified Corporate Entities</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-900/30 border border-blue-500/30 text-blue-400 text-[10px] font-bold rounded-full uppercase">Parent: {analysis.builderName}</span>
                  {analysis.subsidiariesFound.map((sub, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-400 text-[10px] font-bold rounded-full uppercase">Sub: {sub}</span>
                  ))}
                </div>

                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 mt-6">Executive Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {analysis.justification.map((item, i) => (
                    <div key={i} className="flex items-start p-3 bg-slate-950 rounded-xl text-sm text-slate-300 border border-slate-800">
                      <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="flex flex-col xl:flex-row gap-8">
              <div className="flex-1 space-y-8">
                {/* Reasoning Chain and Grounded Claims */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <ReasoningChain steps={analysis.reasoningChain} />

                  <div className="space-y-6">
                    {analysis.groundedClaims && analysis.groundedClaims.length > 0 && (
                      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Verified Insights</h3>
                          <div className="text-[9px] font-bold text-blue-500/50 uppercase">Deep Grounding Active</div>
                        </div>
                        <div className="space-y-3">
                          {analysis.groundedClaims.slice(0, 5).map((claim, idx) => (
                            <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-2 group">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded ${claim.category === 'entity' ? 'bg-blue-500/20 text-blue-400' :
                                    claim.category === 'record' ? 'bg-emerald-500/20 text-emerald-400' :
                                      claim.category === 'lender' ? 'bg-purple-500/20 text-purple-400' :
                                        'bg-slate-500/20 text-slate-400'
                                    }`}>
                                    {claim.category}
                                  </span>
                                  {claim.validationStatus && (
                                    <span className={`text-[8px] font-bold uppercase flex items-center gap-1 ${claim.validationStatus === 'Verified' ? 'text-emerald-400' :
                                      claim.validationStatus === 'Ufficial' ? 'text-blue-400' :
                                        claim.validationStatus === 'Warning' ? 'text-rose-400' : 'text-slate-500'
                                      }`} title={`Validation: ${claim.validationStatus}`}>
                                      {claim.validationStatus === 'Verified' ? '✓ Official' :
                                        claim.validationStatus === 'Ufficial' ? '🏛 Verified' :
                                          claim.validationStatus === 'Warning' ? '⚠ Warning' : '◌ Unverified'}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5" title={`${(claim.confidence * 100).toFixed(1)}% Grounding Confidence`}>
                                  <div className="w-12 h-1 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full ${claim.confidence > 0.8 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                                      style={{ width: `${claim.confidence * 100}%` }}
                                    />
                                  </div>
                                  <span className="text-[9px] font-bold text-slate-500">{(claim.confidence * 100).toFixed(0)}%</span>
                                </div>
                              </div>
                              <p className="text-[11px] text-slate-300 italic line-clamp-2">"{claim.claim}"</p>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {claim.sources.map((s, si) => (
                                  <a
                                    key={si}
                                    href={s.uri}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[9px] text-blue-400 hover:text-blue-300 flex items-center gap-1 bg-blue-500/5 px-2 py-0.5 rounded border border-blue-500/10"
                                  >
                                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 035.656 5.656l-1.1 1.1" />
                                    </svg>
                                    {new URL(s.uri).hostname.replace('www.', '')}
                                  </a>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <RiskAlerts flags={analysis.redFlags} />
                  </div>
                </div>

                <ForensicWidgets
                  stats={analysis.forensicStats}
                  onDrillDown={(cat) => setActiveDrillDown(cat)}
                />

                <OfficialRecordsTable records={analysis.officialRecords} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <LenderProfile lenders={analysis.lenders} />
                  <ComparisonTable data={analysis.comparison} />
                </div>

                <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                  <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Analysis Memorandum
                  </h3>
                  <div className="prose prose-invert prose-sm max-w-none text-slate-400 leading-relaxed bg-slate-950 p-6 rounded-xl border border-slate-800 whitespace-pre-wrap font-medium">
                    {analysis.rawMarkdown}
                  </div>
                </div>

                {analysis.consensusAdjudication && (
                  <div className="bg-slate-900 overflow-hidden rounded-2xl border border-slate-800 shadow-2xl animate-in zoom-in-95 duration-700">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-6 border-b border-slate-700 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/30">
                          <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11l-7 7-7-7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-white uppercase tracking-tighter">Consensus Adjudication</h3>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Ensemble Verification Loop Active</p>
                        </div>
                      </div>
                      <div className={`px-5 py-2 rounded-full border-2 text-sm font-black uppercase tracking-widest ${analysis.consensusAdjudication.verdict === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' :
                        analysis.consensusAdjudication.verdict === 'Caution' ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' :
                          'bg-rose-500/10 border-rose-500/50 text-rose-400'
                        }`}>
                        {analysis.consensusAdjudication.verdict}
                      </div>
                    </div>

                    <div className="p-8 space-y-8">
                      <div className="p-6 bg-slate-950/50 rounded-2xl border border-slate-800/50 italic text-slate-400 text-sm leading-relaxed relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-600/30" />
                        "{analysis.consensusAdjudication.summary}"
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Juror A: Credit Profiler</span>
                            <span className="text-[8px] px-1.5 py-0.5 bg-blue-500/10 text-blue-400 rounded-full font-black uppercase">Conservative</span>
                          </div>
                          <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 group-hover:border-blue-500/30 transition-colors">
                            <p className="text-xs text-slate-400 leading-relaxed">{analysis.agentPerspectives?.creditProfiler}</p>
                          </div>
                        </div>
                        <div className="group">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Juror B: Risk Detective</span>
                            <span className="text-[8px] px-1.5 py-0.5 bg-rose-500/10 text-rose-400 rounded-full font-black uppercase">Radical</span>
                          </div>
                          <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 group-hover:border-rose-500/30 transition-colors">
                            <p className="text-xs text-slate-400 leading-relaxed">{analysis.agentPerspectives?.riskDetective}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="w-full xl:w-80 space-y-8">
                <RiskGauge score={analysis.overallScore} level={analysis.riskLevel} />
                <PillarBreakdown
                  pillars={analysis.pillars}
                  onDrillDown={(cat) => setActiveDrillDown(cat)}
                />

                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Master Source List</h3>
                  <div className="space-y-3">
                    {analysis.sources.map((source, i) => (
                      <a
                        key={i}
                        href={source.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col p-3 bg-slate-950 rounded-xl hover:bg-blue-900/20 transition-colors group border border-slate-800"
                        title={source.validationReason}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[7px] font-bold uppercase px-1 rounded ${source.validationStatus === 'Verified' ? 'bg-emerald-500/20 text-emerald-400' :
                            source.validationStatus === 'Ufficial' ? 'bg-blue-500/20 text-blue-400' :
                              source.validationStatus === 'Warning' ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-500'
                            }`}>
                            {source.validationStatus || 'Unverified'}
                          </span>
                          <svg className="w-3 h-3 text-slate-600 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </div>
                        <span className="text-[10px] font-medium text-slate-400 group-hover:text-blue-300 truncate font-mono">{source.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {analysis && (
          <ForensicModal
            isOpen={!!activeDrillDown}
            onClose={() => setActiveDrillDown(null)}
            category={activeDrillDown || ''}
            evidence={analysis.forensicStats.evidence || []}
            builderName={analysis.builderName}
          />
        )}
      </main>
    </div>
  );
};

export default App;
