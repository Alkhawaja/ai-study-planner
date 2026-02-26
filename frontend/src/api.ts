import axios, { AxiosInstance } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
});

export const studyPlansApi = {
  create: (data: any) => api.post('/api/study-plans', data),
  getAll: () => api.get('/api/study-plans'),
  getById: (id: string) => api.get(`/api/study-plans/${id}`),
  logSession: (planId: string, sessionData: any) =>
    api.post(`/api/study-plans/${planId}/log-session`, sessionData),
  getQuiz: (planId: string, topic: string) =>
    api.post(`/api/study-plans/${planId}/quiz`, { topic }),
  getSpacedRepetition: (planId: string) =>
    api.get(`/api/study-plans/${planId}/spaced-repetition`),
  delete: (id: string) => api.delete(`/api/study-plans/${id}`),
};
