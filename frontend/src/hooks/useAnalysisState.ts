import { useQuery } from '@tanstack/react-query';
import { getAnalysisState } from '../api/cases';

export function useAnalysisState(caseId: string) {
  return useQuery({
    queryKey: ['analysis', caseId],
    queryFn: () => getAnalysisState(caseId),
    enabled: !!caseId,
    staleTime: 30000,
  });
}