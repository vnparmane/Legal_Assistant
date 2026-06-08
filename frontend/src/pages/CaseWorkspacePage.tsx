import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCaseStatus, getAnalysisState } from '../api/cases';
import { useCaseStore } from '../stores/useCaseStore';
import { useCaseWebSocket } from '../hooks/useCaseWebSocket';
import CaseSummaryPanel from '../components/case-workspace/CaseSummaryPanel';
import LawCard from '../components/case-workspace/LawCard';
import AnalysisSynthesis from '../components/case-workspace/AnalysisSynthesis';
import JudgmentsPanel from '../components/case-workspace/JudgmentsPanel';
import ChatBar from '../components/case-workspace/ChatBar';

export default function CaseWorkspacePage() {
  const { caseId } = useParams<{ caseId: string }>();
  const { setCase, analysisState, state, isReady } = useCaseStore();
  useCaseWebSocket(caseId!);

  // Initial data fetch
  const { data: initialStatus } = useQuery({
    queryKey: ['caseStatus', caseId],
    queryFn: () => getCaseStatus(caseId!),
    enabled: !!caseId,
  });

  useEffect(() => {
    if (caseId) {
      setCase(caseId);
      getAnalysisState(caseId).then((analysis) => useCaseStore.getState().updateAnalysis(analysis));
    }
  }, [caseId]);

  return (
    <main className="flex-1 flex flex-row overflow-hidden">
      {/* Left Panel */}
      <section className="w-1/4 min-w-[280px] max-w-[320px] bg-surface border-r border-outline-variant overflow-y-auto">
        <CaseSummaryPanel
          caseNumber={initialStatus?.caseNumber}
          parties={analysisState.facts?.entities}
          jurisdiction={analysisState.facts?.jurisdiction}
          issues={analysisState.facts?.issues}
          timeline={analysisState.timeline}
        />
      </section>

      {/* Center Panel */}
      <section className="flex-1 bg-surface-container-lowest flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-margin-desktop pb-32">
          <div className="max-w-[800px] mx-auto space-y-8">
            {analysisState.laws?.map((law: any) => (
              <LawCard key={law.section} law={law} />
            ))}
            <AnalysisSynthesis summary={analysisState.summary} />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full bg-surface-container-lowest border-t p-4 flex justify-center">
          <ChatBar caseId={caseId!} />
        </div>
      </section>

      {/* Right Panel */}
      <section className="w-1/4 min-w-[300px] max-w-[380px] bg-surface border-l overflow-y-auto">
        <JudgmentsPanel judgments={analysisState.judgments} />
      </section>
    </main>
  );
}