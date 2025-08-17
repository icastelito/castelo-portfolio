import axios from 'axios';
import type { Project, Skill, Experience, Profile } from '../types';

const API_BASE_URL = import.meta.env.DEV ? 'http://localhost:3002' : '';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Interceptor para lidar com erros em produção
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!import.meta.env.DEV) {
      // Em produção, retorna dados mocados se a API falhar
      console.warn('API not available in production, using fallback data');
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

export const projectsApi = {
  getAll: () => api.get<Project[]>('/projects'),
  getById: (id: number) => api.get<Project>(`/projects/${id}`),
  create: (project: Omit<Project, 'id'>) => api.post<Project>('/projects', project),
  update: (id: number, project: Partial<Project>) => api.put<Project>(`/projects/${id}`, project),
  delete: (id: number) => api.delete(`/projects/${id}`),
};

export const skillsApi = {
  getAll: () => api.get<Skill[]>('/skills'),
  create: (skill: Omit<Skill, 'id'>) => api.post<Skill>('/skills', skill),
  update: (id: number, skill: Partial<Skill>) => api.put<Skill>(`/skills/${id}`, skill),
  delete: (id: number) => api.delete(`/skills/${id}`),
};

export const experienceApi = {
  getAll: () => api.get<Experience[]>('/experience'),
  create: (experience: Omit<Experience, 'id'>) => api.post<Experience>('/experience', experience),
  update: (id: number, experience: Partial<Experience>) => api.put<Experience>(`/experience/${id}`, experience),
  delete: (id: number) => api.delete(`/experience/${id}`),
};

export const profileApi = {
  get: () => api.get<Profile>('/profile'),
  update: (profile: Profile) => api.put<Profile>('/profile', profile),
};

export default api;
