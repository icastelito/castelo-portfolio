export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string | null;
  featured: boolean;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile';
  createdAt: string;
}

export interface Skill {
  id: number;
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'database' | 'tools';
}

export interface Experience {
  id: number;
  company: string;
  position: string;
  startDate: string;
  endDate?: string | null;
  description: string;
  technologies: string[];
}

export interface Profile {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  avatar: string;
  linkedin: string;
  github: string;
  website: string;
}
