import apiClient from './client';

export const sendMessage = (caseId: string, message: string) =>
  apiClient.post(`/cases/${caseId}/chat`, { message }).then((res) => res.data);

export const getChatHistory = (caseId: string) =>
  apiClient.get(`/cases/${caseId}/chat`).then((res) => res.data);