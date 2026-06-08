import { create } from 'zustand';

interface CaseState {
  caseId: string | null;
  analysisState: any; // typed analysis JSON
  state: string; // case state machine status
  isReady: boolean;
  setCase: (caseId: string) => void;
  updateAnalysis: (analysis: any) => void;
  setReady: () => void;
}

export const useCaseStore = create<CaseState>((set) => ({
  caseId: null,
  analysisState: {},
  state: 'UPLOADED',
  isReady: false,
  setCase: (caseId) => set({ caseId }),
  updateAnalysis: (analysis) => set({ analysisState: analysis, state: analysis._state ?? 'ANALYSIS_PARTIAL' }),
  setReady: () => set({ isReady: true, state: 'READY' }),
}));