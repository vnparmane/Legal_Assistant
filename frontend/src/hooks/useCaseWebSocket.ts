import { useEffect } from 'react';
import { useWebSocketStore } from '../stores/useWebSocketStore';
import { useCaseStore } from '../stores/useCaseStore';
import { getAnalysisState } from '../api/cases';
import toast from 'react-hot-toast';

export function useCaseWebSocket(caseId: string) {
  const { connect, disconnect } = useWebSocketStore();
  const updateAnalysis = useCaseStore((s) => s.updateAnalysis);
  const setReady = useCaseStore((s) => s.setReady);

  useEffect(() => {
    const ws = connect(caseId);

    ws.onmessage = async (event) => {
      const data = JSON.parse(event.data);
      switch (data.event) {
        case 'SECTION_UPDATED':
        case 'TASK_COMPLETED':
          try {
            const analysis = await getAnalysisState(caseId);
            updateAnalysis(analysis);
          } catch (e) {
            console.error('Failed to fetch analysis', e);
          }
          break;
        case 'CASE_READY':
          setReady();
          toast.success('Case analysis complete');
          break;
        case 'CASE_FAILED':
          toast.error(`Analysis failed: ${data.reason}`);
          break;
        default:
          break;
      }
    };

    return () => {
      disconnect(caseId);
    };
  }, [caseId, connect, disconnect, updateAnalysis, setReady]);
}