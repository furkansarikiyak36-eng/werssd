export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  audio_url: string;
  duration: number; // seconds
  category_id: string;
  is_premium: boolean;
}

export interface ProgramDay {
  id: string;
  day_number: number;
  title: string;
  session_id: string;
}

export interface ProgramWeek {
  id: string;
  week_number: number;
  title: string;
  days: ProgramDay[];
}

export interface Program {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  weeks: ProgramWeek[];
}
