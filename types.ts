export enum AppView {
  DASHBOARD = 'DASHBOARD',
  ROADMAP = 'ROADMAP',
  MENTOR = 'MENTOR',
}

export interface RoadmapStep {
  id: number;
  title: string;
  description: string;
  javaContext: string; // Context specifically for Java devs
  keyTopics: string[];
  resources: string[];
  status: 'locked' | 'active' | 'completed';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface SkillData {
  subject: string;
  javaDev: number;
  quantDev: number;
  fullRange: number;
}