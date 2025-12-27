
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useForensicAnalysis } from './useForensicAnalysis';
import * as geminiService from '../services/geminiService';
import { BuilderAnalysis } from '../types';

vi.mock('../services/geminiService');

const mockAnalysis: BuilderAnalysis = {
  id: '1',
  builderName: 'Test Builder',
  location: 'Test Location',
  timestamp: new Date().toISOString(),
  overallScore: 85,
  riskLevel: 'Low',
  subsidiariesFound: [],
  pillars: {
    marketPresence: { name: 'Market Presence', score: 80, details: [] },
    legalCompliance: { name: 'Legal Compliance', score: 90, details: [] },
    financialHealth: { name: 'Financial Health', score: 85, details: [] },
  },
  forensicStats: {
    grantorDeedsCount: 0,
    deedsOfTrustCount: 0,
    releasesCount: 0,
    noticesOfDefault: 0,
    isInternalChurningDetected: false,
    estimatedLTV: 0,
    avgDaysToRelease: 0,
    taxDelinquent: false,
    isPubliclyTraded: false,
    evidence: [],
  },
  officialRecords: [],
  lenders: [],
  comparison: [],
  justification: [],
  redFlags: [],
  deductions: [],
  sources: [],
  groundedClaims: [],
  analysisConfidence: 95,
  reasoningChain: [],
  rawMarkdown: '',
};

describe('useForensicAnalysis', () => {
  const analyzeBuilderMock = vi.spyOn(geminiService, 'analyzeBuilder');

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should handle a successful analysis', async () => {
    analyzeBuilderMock.mockResolvedValue(mockAnalysis);

    const { result } = renderHook(() => useForensicAnalysis());
    const updateHistoryCallback = vi.fn();

    await act(async () => {
      await result.current.handleSearch('Test Builder', 'Test Location', updateHistoryCallback);
    });

    expect(result.current.isAnalyzing).toBe(false);
    expect(result.current.analysis).toEqual(mockAnalysis);
    expect(result.current.error).toBeNull();
    expect(updateHistoryCallback).toHaveBeenCalledWith(mockAnalysis);
  });

  it('should handle a failed analysis', async () => {
    analyzeBuilderMock.mockRejectedValue(new Error('API Error'));

    const { result } = renderHook(() => useForensicAnalysis());
    const updateHistoryCallback = vi.fn();

    await act(async () => {
      await result.current.handleSearch('Test Builder', 'Test Location', updateHistoryCallback);
    });

    expect(result.current.isAnalyzing).toBe(false);
    expect(result.current.analysis).toBeNull();
    expect(result.current.error).toBe('Forensic scan failed. Verify API configuration and builder records.');
    expect(updateHistoryCallback).not.toHaveBeenCalled();
  });

  it('should not call analyzeBuilder if inputs are empty', async () => {
    const { result } = renderHook(() => useForensicAnalysis());
    const updateHistoryCallback = vi.fn();

    await act(async () => {
      await result.current.handleSearch('', '', updateHistoryCallback);
    });

    expect(analyzeBuilderMock).not.toHaveBeenCalled();
  });
});