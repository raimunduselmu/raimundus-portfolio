export type ProjectCategory =
  | 'Semua'
  | 'Data Science'
  | 'Web Dev '
  | 'Hardware';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  period: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  repoUrl?: string;
  demoUrl?: string;
  image?: string;
}

export interface TechStackGroup {
  group: string;
  items: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  githubUrl: string;
  linkedinUrl?: string;
  openForWork: boolean;
}
