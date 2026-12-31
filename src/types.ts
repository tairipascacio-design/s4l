export type ActiveTab = 'inicio' | 'diario' | 'chat' | 'recursos';

export interface DailyEntry {
  id: string;
  dayNumber: number;
  tema: string;
  titulo: string;
  reflexion: [string, string];
  frase: string;
  autor: string;
  versiculo: string;
  cita: string;
  isCustom?: boolean;
}

export interface JournalEntry {
  id: string;
  dateISO: string;
  dateFormatted: string;
  emotionId: string;
  emotionLabel: string;
  emotionEmoji: string;
  note: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export type ResourceTag =
  | 'Fortaleza'
  | 'Paz Interior'
  | 'Amor Propio'
  | 'Duelo'
  | 'Ansiedad'
  | 'Gratitud'
  | 'Esperanza'
  | 'Fe';

export interface ResourceItem {
  id: string;
  title: string;
  tag: ResourceTag;
  format: 'lectura' | 'meditacion';
  duration: string;
  summary: string;
  paragraphs: string[];
  versiculo: string;
  cita: string;
}
