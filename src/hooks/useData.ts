import { useState, useEffect } from 'react';
import { projectsApi, skillsApi, experienceApi, profileApi } from '../services/api';
import type { Project, Skill, Experience, Profile } from '../types';

// Dados fallback para produção
const fallbackProjects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Plataforma completa de e-commerce com React, Node.js e PostgreSQL",
    technologies: ["React", "Node.js", "PostgreSQL", "Express", "TypeScript"],
    image: "https://via.placeholder.com/400x300",
    githubUrl: "https://github.com/user/ecommerce",
    liveUrl: "https://ecommerce-demo.vercel.app",
    featured: true,
    category: "fullstack",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Aplicação de gerenciamento de tarefas com funcionalidades avançadas",
    technologies: ["Vue.js", "Firebase", "Vuetify"],
    image: "https://via.placeholder.com/400x300",
    githubUrl: "https://github.com/user/task-manager",
    liveUrl: "https://task-manager-demo.vercel.app",
    featured: false,
    category: "frontend",
    createdAt: "2024-02-20"
  }
];

const fallbackSkills: Skill[] = [
  { id: 1, name: "JavaScript", level: 90, category: "frontend" },
  { id: 2, name: "TypeScript", level: 85, category: "frontend" },
  { id: 3, name: "React", level: 90, category: "frontend" },
  { id: 4, name: "Node.js", level: 85, category: "backend" }
];

const fallbackExperience: Experience[] = [
  {
    id: 1,
    company: "Tech Company",
    position: "Desenvolvedor Full Stack",
    startDate: "2022-01",
    endDate: null,
    description: "Desenvolvimento de aplicações web usando React, Node.js e PostgreSQL",
    technologies: ["React", "Node.js", "PostgreSQL", "TypeScript"]
  }
];

const fallbackProfile: Profile = {
  name: "Seu Nome",
  title: "Desenvolvedor Full Stack",
  email: "seu.email@example.com",
  phone: "+55 11 99999-9999",
  location: "São Paulo, SP",
  bio: "Desenvolvedor Full Stack apaixonado por criar soluções inovadoras e eficientes.",
  avatar: "https://via.placeholder.com/200x200",
  linkedin: "https://linkedin.com/in/seuusuario",
  github: "https://github.com/seuusuario",
  website: "https://seusite.com.br"
};

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        if (import.meta.env.DEV) {
          const response = await projectsApi.getAll();
          setProjects(response.data);
        } else {
          setProjects(fallbackProjects);
        }
      } catch (err) {
        setError('Erro ao carregar projetos');
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return { projects, loading, error };
};

export const useSkills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        if (import.meta.env.DEV) {
          const response = await skillsApi.getAll();
          setSkills(response.data);
        } else {
          setSkills(fallbackSkills);
        }
      } catch (err) {
        setError('Erro ao carregar habilidades');
        setSkills(fallbackSkills);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  return { skills, loading, error };
};

export const useExperience = () => {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        setLoading(true);
        if (import.meta.env.DEV) {
          const response = await experienceApi.getAll();
          setExperience(response.data);
        } else {
          setExperience(fallbackExperience);
        }
      } catch (err) {
        setError('Erro ao carregar experiência');
        setExperience(fallbackExperience);
      } finally {
        setLoading(false);
      }
    };

    fetchExperience();
  }, []);

  return { experience, loading, error };
};

export const useProfile = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        if (import.meta.env.DEV) {
          const response = await profileApi.get();
          setProfile(response.data);
        } else {
          setProfile(fallbackProfile);
        }
      } catch (err) {
        setError('Erro ao carregar perfil');
        setProfile(fallbackProfile);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return { profile, loading, error };
};
