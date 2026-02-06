
export interface AnalysisResult {
  jobSummary: string;
  jobRole?: string;
  company?: string;
  keywords: string[];
  matchScore: number;
  missingKeywords: string[];
  improvementTips: string[];
}

export interface AnalysisHistoryItem {
  id: number;
  job_role: string;
  company_name?: string;
  match_score: number;
  timestamp: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

// FIX: Added missing User type for authentication features.
export interface User {
  id: string;
  name: string;
  email: string;
}

export enum AppState {
  SETUP = 'SETUP',
  ANALYZING = 'ANALYZING',
  DASHBOARD = 'DASHBOARD',
}

export interface UserContext {
  resumeText: string;
  jobDescriptionText: string;
}
