
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Hardware' | 'Software' | 'Tools';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
