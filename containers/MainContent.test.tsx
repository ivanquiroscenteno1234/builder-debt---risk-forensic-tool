
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import MainContent from './MainContent';
import { BuilderAnalysis, AgentActivity } from '../types';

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

describe('MainContent', () => {
  const mockSetBuilderInput = vi.fn();
  const mockSetLocationInput = vi.fn();
  const mockHandleSearch = vi.fn((e) => e.preventDefault());

  const defaultProps = {
    builderInput: '',
    setBuilderInput: mockSetBuilderInput,
    locationInput: '',
    setLocationInput: mockSetLocationInput,
    isAnalyzing: false,
    analysis: null,
    agentActivities: [],
    handleSearch: mockHandleSearch,
  };

  it('should render the search form', () => {
    render(<MainContent {...defaultProps} />);
    expect(screen.getByPlaceholderText('Target Builder LLC Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('County, State')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Audit Builder' })).toBeInTheDocument();
  });

  it('should update input fields on change', () => {
    render(<MainContent {...defaultProps} />);
    const builderInput = screen.getByPlaceholderText('Target Builder LLC Name');
    const locationInput = screen.getByPlaceholderText('County, State');

    fireEvent.change(builderInput, { target: { value: 'New Builder' } });
    fireEvent.change(locationInput, { target: { value: 'New Location' } });

    expect(mockSetBuilderInput).toHaveBeenCalledWith('New Builder');
    expect(mockSetLocationInput).toHaveBeenCalledWith('New Location');
  });

  it('should call handleSearch on form submission', () => {
    render(<MainContent {...defaultProps} />);
    const form = screen.getByRole('button', { name: 'Audit Builder' }).closest('form');
    fireEvent.submit(form!);
    expect(mockHandleSearch).toHaveBeenCalled();
  });

  it('should display the loading state when analyzing', () => {
    render(<MainContent {...defaultProps} isAnalyzing={true} />);
    expect(screen.getByRole('button', { name: 'Mapping Entity Hierarchy...' })).toBeDisabled();
    expect(screen.getByText('Grounding Discovery Pipeline')).toBeInTheDocument();
  });

  it('should display the analysis report when analysis is complete', () => {
    render(<MainContent {...defaultProps} analysis={mockAnalysis} />);
    expect(screen.getByText('Test Builder')).toBeInTheDocument();
    expect(screen.getByText(/Verification Confidence/)).toBeInTheDocument();
  });
});