
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface ProfileData {
  name: string;
  title: string;
  bio: string;
  skills: string[];
  projects: Project[];
}
