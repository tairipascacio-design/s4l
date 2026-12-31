import type { ChatMessage, DailyEntry, JournalEntry } from '../types';

const KEYS = {
  USER_NAME: 'sfl_user_name',
  ONBOARDING_DONE: 'sfl_onboarding_done',
  JOURNAL_ENTRIES: 'sfl_journal_entries',
  CHAT_MESSAGES: 'sfl_chat_messages',
  CUSTOM_QUOTES: 'sfl_custom_quotes',
  DAILY_REMINDER: 'sfl_daily_reminder',
} as const;

export function getStoredUserName(): string {
  try {
    return localStorage.getItem(KEYS.USER_NAME) ?? '';
  } catch {
    return '';
  }
}

export function setStoredUserName(name: string): void {
  try {
    const cleaned = name.trim();
    if (cleaned) {
      localStorage.setItem(KEYS.USER_NAME, cleaned);
    } else {
      localStorage.removeItem(KEYS.USER_NAME);
    }
    localStorage.setItem(KEYS.ONBOARDING_DONE, 'true');
  } catch {
    // Ignore storage quota errors
  }
}

export function isOnboardingDone(): boolean {
  try {
    return localStorage.getItem(KEYS.ONBOARDING_DONE) === 'true';
  } catch {
    return false;
  }
}

export function markOnboardingDone(): void {
  try {
    localStorage.setItem(KEYS.ONBOARDING_DONE, 'true');
  } catch {
    // Ignore storage errors
  }
}

export function getJournalEntries(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.JOURNAL_ENTRIES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveJournalEntries(entries: JournalEntry[]): void {
  try {
    localStorage.setItem(KEYS.JOURNAL_ENTRIES, JSON.stringify(entries));
  } catch {
    // Ignore storage errors
  }
}

export function getStoredChatMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(KEYS.CHAT_MESSAGES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveChatMessages(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(KEYS.CHAT_MESSAGES, JSON.stringify(messages));
  } catch {
    // Ignore storage errors
  }
}

export function getCustomQuotes(): DailyEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_QUOTES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomQuotes(quotes: DailyEntry[]): void {
  try {
    localStorage.setItem(KEYS.CUSTOM_QUOTES, JSON.stringify(quotes));
  } catch {
    // Ignore storage errors
  }
}

export function getDailyReminderEnabled(): boolean {
  try {
    return localStorage.getItem(KEYS.DAILY_REMINDER) === 'true';
  } catch {
    return false;
  }
}

export function setDailyReminderEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(KEYS.DAILY_REMINDER, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export function formatSpanishDate(date: Date = new Date()): string {
  const formatted = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}
