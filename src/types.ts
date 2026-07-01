export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "study" | "work" | "invest" | "other";
  highlights: string[];
}

export interface Destination {
  id: string;
  name: string;
  tagline: string;
  capital: string;
  language: string;
  processingTime: string;
  successRate: string;
  bgImage: string;
  description: string;
  popularPaths: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
  visaType: string;
  country: string;
  flag: string;
  videoUrl?: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  visaType: string;
  country: string;
  flag: string;
  quote: string;
  image: string;
  timeline: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface AssessmentProfile {
  name: string;
  age: number;
  education: string;
  experience: string;
  englishScore: string;
  destination: string;
  currentRole: string;
}

export interface AssessmentResult {
  score: number;
  status: string;
  summary: string;
  pathways: string[];
  strengths: string[];
  areasOfImprovement: string[];
  nextSteps: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "system";
  content: string;
  timestamp: string;
}

export interface Appointment {
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  visaInterest: string;
  notes?: string;
}
