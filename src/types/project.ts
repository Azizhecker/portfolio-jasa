
export type ProjectCategory =
  | "Desain Grafis"
  | "Website"
  | "UI/UX"
  | "Multimedia"
  | "Data Science"
  | "Machine Learning";

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  overview: string;
  year: string;
  client: string;
  role: string;
  technologies: string[];
  features: string[];
  thumbnail: string;
  gallery: string[];
  featured: boolean;
  serviceSlug: string;
  demoUrl?: string;
  githubUrl?: string;
}
