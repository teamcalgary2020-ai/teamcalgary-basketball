export interface AcademyInfo {
  name: string;
  englishName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  philosophy: string;
  philosophyTitle: string;
  history: string[];
  address: string;
  phone: string;
  email: string;
  kakaoLink: string;
  instagramLink: string;
  youtubeLink: string;
  ckbaInstagramLink: string;
  mapEmbedUrl: string;
}

export type ProgramLevel = 'Regular' | 'Special' | 'Elite' | 'Private';

export interface Program {
  id: string;
  title: string;
  level: ProgramLevel;
  target: string;
  description: string;
  schedule: string;
  price: string;
  image: string;
  tag: string;
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  career: string[];
  specialties: string[];
  image: string;
}

export type NewsType = 'notice' | 'gallery' | 'event';

export interface NewsArticle {
  id: string;
  title: string;
  type: NewsType;
  content: string;
  date: string;
  image?: string;
  images?: string[];
  views: number;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  studentName: string;
  studentAge: string;
  level: string;
  message: string;
  date: string;
  status: 'pending' | 'completed';
}

export type CalendarEventType = 'spring' | 'fall' | 'summer' | 'game' | 'event' | 'off';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // e.g., "14:00 - 16:00"
  description?: string;
  type: CalendarEventType;
}

export interface SiteSettings {
  primaryColor: string; // #1D1160
  secondaryColor: string; // #E56020
  fontSans: string;
  allowPublicInquiries: boolean;
}
