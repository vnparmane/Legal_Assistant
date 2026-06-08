import apiClient from './client';

export const searchResearch = (query: string) => apiClient.post('/research/search', { query }).then((res) => res.data);
export const getJudgment = (judgmentId: string) => apiClient.get(`/research/judgments/${judgmentId}`).then((res) => res.data);
export const getResearchNotes = (caseId: string) => apiClient.get(`/research/notes?case_id=${caseId}`).then((res) => res.data);
export const saveResearchNote = (note: any) => apiClient.post('/research/notes', note).then((res) => res.data);