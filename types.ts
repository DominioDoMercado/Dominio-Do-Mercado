
export interface User {
  email: string;
  name: string;
  password?: string; // Optional because Google Auth might not have one locally stored in this mock
  isAdmin: boolean;
  allowedCourses: string[]; // List of Course IDs
  avatarUrl?: string;
}

export interface Lesson {
  id: string;
  title: string;
  videoUrl: string; // Embed URL or similar
  duration: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailType?: 'image' | 'video'; // New field to support video covers
  price: number;
  modules: Module[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  usersList: User[]; // Mock database of all users
}

export type CompetitionLevel = 'Baixa' | 'Média' | 'Alta';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  margin: number;
  competition: CompetitionLevel;
  solvesProblem: boolean;
  imageUrl: string;
  description: string;
  // Computed on the fly usually, but useful to have in interface for sorting
  opportunityScore?: number; 
}
