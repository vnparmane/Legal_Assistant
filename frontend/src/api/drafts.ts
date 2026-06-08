import apiClient from './client';

export const getDraft = (draftId: string) => apiClient.get(`/drafts/${draftId}`).then((res) => res.data);
export const updateDraft = (draftId: string, content: any) => apiClient.put(`/drafts/${draftId}`, { content });
export const generateDraft = (caseId: string, draftType: string) => apiClient.post(`/cases/${caseId}/drafts/generate`, { draft_type: draftType });
export const getDraftTemplates = () => apiClient.get('/drafts/templates').then((res) => res.data);