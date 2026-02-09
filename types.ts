
export type Locale = 'en' | 'zh';

export interface LocalizedString {
  en: string;
  zh: string;
}

export interface AircraftSpec {
  label: LocalizedString;
  value: LocalizedString;
  icon: string;
  description: LocalizedString;
}

export interface ComparisonData {
  name: string;
  range: number;
  capacity: number;
  length: number;
  speed: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}
