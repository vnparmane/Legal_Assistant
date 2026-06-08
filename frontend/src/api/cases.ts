import apiClient from './client';

export const getRecentCases = () =>
	apiClient.get('/cases').then((res) => {
		const data = res.data;

		if (Array.isArray(data)) {
			return data;
		}

		return data?.cases ?? data?.results ?? [];
	});
export const getCaseStatus = (caseId: string) => apiClient.get(`/cases/${caseId}/status`).then((res) => res.data);
export const getAnalysisState = (caseId: string) => apiClient.get(`/cases/${caseId}/analysis`).then((res) => res.data);
export const createCase = (formData: FormData) => apiClient.post('/cases/create', formData);
export const retryTask = (caseId: string, taskName: string) => apiClient.post(`/cases/${caseId}/retry-task`, { task_name: taskName });

// Temporary stubs (replace with real API calls when endpoints are ready)
export const getHearings = () => Promise.resolve([]);
export const getDrafts = () => Promise.resolve([]);