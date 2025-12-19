
export interface GroundingSource {
  title: string;
  uri: string;
}

export interface RiskPillar {
  name: string;
  score: number;
  details: string[];
}

export interface ComparisonData {
  metric: string;
  builderValue: string;
  countyAvg: string;
}

export interface RedFlag {
  type: 'Critical' | 'Warning' | 'Info';
  title: string;
  description: string;
}

export interface RiskDeduction {
  points: number;
  reason: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface Lender {
  name: string;
  tier: 'Tier 1' | 'Regional' | 'Private' | 'Hard Money';
  exposureEstimate: string;
}

export interface EvidenceItem {
  date?: string;
  title: string;
  description: string;
  category: string;
  documentUrl?: string;
}

export interface OfficialRecord {
  date: string;
  instrumentId: string;
  documentType: string;
  grantor: string;
  grantee: string;
  details: string;
  entityType: 'Parent' | 'Subsidiary' | 'SPE' | 'Unknown';
  relatedEntityName?: string;
  documentUrl?: string;
}

export interface ForensicStats {
  grantorDeedsCount: number;
  deedsOfTrustCount: number;
  releasesCount: number;
  noticesOfDefault: number;
  isInternalChurningDetected: boolean;
  estimatedLTV: number;
  avgDaysToRelease: number;
  taxDelinquent: boolean;
  isPubliclyTraded: boolean;
  evidence: EvidenceItem[];
  countyBenchmarks?: {
    avgDaysToRelease: number;
    avgDebtPerLot: string;
    foreclosureRate: string;
  };
}

export type ValidationStatus = 'Verified' | 'Ufficial' | 'Unverified' | 'Warning';

export interface GroundingSource {
  title: string;
  uri: string;
  validationStatus?: ValidationStatus;
  validationReason?: string;
}

export interface GroundedClaim {
  claim: string;
  confidence: number; // 0-1 from Gemini
  sources: GroundingSource[];
  category: 'entity' | 'record' | 'risk' | 'lender';
  validationStatus?: ValidationStatus;
}

export interface ReasoningStep {
  step: number;
  action: string; // "Searched for...", "Found...", "Analyzed..."
  finding: string;
  timestamp: string;
  confidence: number;
  model?: string;
  thoughts?: string; // Raw CoT from Gemini
}

export interface BuilderAnalysis {
  id: string;
  builderName: string;
  location: string;
  timestamp: string;
  overallScore: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  subsidiariesFound: string[];
  pillars: {
    marketPresence: RiskPillar;
    legalCompliance: RiskPillar;
    financialHealth: RiskPillar;
  };
  forensicStats: ForensicStats;
  officialRecords: OfficialRecord[];
  lenders: Lender[];
  comparison: ComparisonData[];
  justification: string[];
  redFlags: RedFlag[];
  deductions: RiskDeduction[];
  sources: GroundingSource[];
  groundedClaims: GroundedClaim[]; // NEW
  analysisConfidence: number; // NEW: overall confidence 0-100
  reasoningChain: ReasoningStep[]; // NEW
  rawMarkdown: string; // The primary Stage 3 report
  agentPerspectives?: {
    creditProfiler: string;
    riskDetective: string;
  };
  consensusAdjudication?: {
    summary: string;
    finalAdjudicatedScore: number;
    verdict: 'Approved' | 'Caution' | 'Rejected';
  };
}

export interface HistoryItem {
  id: string;
  builderName: string;
  location: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  overallScore: number;
}

export interface AgentActivity {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'searching' | 'analyzing' | 'complete' | 'error';
  task?: string;
}

export type ProgressCallback = (activities: AgentActivity[]) => void;
