export interface Skill {
  title: string;
  description: string;
  category: string;
}

export interface Tech {
  id: number;
  name: string;
}

export interface Project {
  id?: number;
  title: string;
  description: string | null;
  image?: string | null;
  github_url?: string | null;
  demo_url?: string | null;
  stack?: string[];
  demoUrl?: string;
  sourceUrl?: string;
  status?: string;
  techs?: Tech[];
  Teches?: Tech[];
  Techs?: Tech[];
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}