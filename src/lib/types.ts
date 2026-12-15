export interface ProjectContent {
  id: number;
  projectName: string;
  heroImageUrl: string | null;
  heroDescription: string;
  projectImageUrl: string | null;
  projectTitle: string;
  projectDescription: string;
  year: string;
  category: string;
  teamAuthor: string;
}

export interface TeamMember {
  id: number;
  sortOrder: number;
  photoLabel: string;
  photoUrl: string | null;
  name: string;
  role: string;
  description: string;
  skills: string;
}

export interface ContactInfo {
  id: number;
  description: string;
  email: string;
  phone: string;
  location: string;
}

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  sortOrder: number;
  imageUrl: string | null;
  imagePosition?: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  challenge: string;
  solution: string;
  highlights: ProjectHighlight[];
  deliverables: string[];
  year: string;
  category: string;
  teamAuthor: string;
}

export interface SiteContent {
  project: ProjectContent;
  projects: ProjectItem[];
  members: TeamMember[];
  contact: ContactInfo;
  source: "postgresql" | "placeholder";
}
