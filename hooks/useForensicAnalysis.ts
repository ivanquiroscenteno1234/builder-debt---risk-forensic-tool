
import { useState } from 'react';
import { analyzeBuilder } from '../services/geminiService';
import { BuilderAnalysis, AgentActivity } from '../types';

export const useForensicAnalysis = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<BuilderAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [agentActivities, setAgentActivities] = useState<AgentActivity[]>([]);

  const handleSearch = async (builderInput: string, locationInput: string, updateHistoryCallback: (analysis: BuilderAnalysis) => void) => {
    if (!builderInput || !locationInput) return;

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);
    setAgentActivities([]);

    try {
      const result = await analyzeBuilder(builderInput, locationInput, setAgentActivities);
      setAnalysis(result);
      updateHistoryCallback(result);
    } catch (err) {
      setError("Forensic scan failed. Verify API configuration and builder records.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    isAnalyzing,
    analysis,
    error,
    agentActivities,
    handleSearch,
  };
};