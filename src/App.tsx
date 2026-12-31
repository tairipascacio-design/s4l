import { useEffect, useMemo, useState } from 'react';
import { DAILY_ENTRIES } from './data/dailyEntries';
import type { ActiveTab, ChatMessage, DailyEntry, JournalEntry } from './types';
import {
  getCustomQuotes,
  getDailyReminderEnabled,
  getJournalEntries,
  getStoredChatMessages,
  getStoredUserName,
  isOnboardingDone,
  markOnboardingDone,
  saveChatMessages,
  saveCustomQuotes,
  saveJournalEntries,
  setDailyReminderEnabled,
  setStoredUserName,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/PWAInstallButton';
import { HomeView } from './components/HomeView';
import { JournalView } from './components/JournalView';
import { ChatView, buildWelcomeMessage } from './components/ChatView';
import { ResourcesView } from './components/ResourcesView';
import { QuotesModal } from './components/QuotesModal';
import { PrivacyModal } from './components/PrivacyModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('inicio');
  const [userName, setUserName] = useState<string>(() => getStoredUserName());
  const [showNamePrompt, setShowNamePrompt] = useState<boolean>(() => !isOnboardingDone());
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => getJournalEntries());
  const [customQuotes, setCustomQuotes] = useState<DailyEntry[]>(() => getCustomQuotes());
  const [dailyReminder, setDailyReminder] = useState<boolean>(() => getDailyReminderEnabled());

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const stored = getStoredChatMessages();
    if (stored.length > 0) return stored;
    return [buildWelcomeMessage(getStoredUserName())];
  });

  const [isQuotesModalOpen, setIsQuotesModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  const allQuoteEntries = useMemo(() => [...DAILY_ENTRIES, ...customQuotes], [customQuotes]);

  // Rotate automatically according to the day of the month (1..30)
  const todayIndex = useMemo(() => {
    const dayOfMonth = new Date().getDate();
    return (dayOfMonth - 1) % DAILY_ENTRIES.length;
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleSaveName = (newName: string) => {
    setUserName(newName);
    setStoredUserName(newName);
    setShowNamePrompt(false);

    // If chat only has the initial welcome message, refresh it warmly with the new name
    setChatMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        const updated = [buildWelcomeMessage(newName)];
        saveChatMessages(updated);
        return updated;
      }
      return prev;
    });
  };

  const handleContinueWithoutName = () => {
    markOnboardingDone();
    setShowNamePrompt(false);
  };

  const handleAddJournalEntry = (entry: JournalEntry) => {
    setJournalEntries((prev) => {
      const updated = [entry, ...prev];
      saveJournalEntries(updated);
      return updated;
    });
  };

  const handleDeleteJournalEntry = (id: string) => {
    setJournalEntries((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveJournalEntries(updated);
      return updated;
    });
  };

  const handleUpdateChatMessages = (updater: (prev: ChatMessage[]) => ChatMessage[]) => {
    setChatMessages((prev) => {
      const updated = updater(prev);
      saveChatMessages(updated);
      return updated;
    });
  };

  const handleResetChat = () => {
    const fresh = [buildWelcomeMessage(userName)];
    setChatMessages(fresh);
    saveChatMessages(fresh);
  };

  const handleAddCustomQuote = (
    payload: Omit<DailyEntry, 'id' | 'dayNumber' | 'reflexion' | 'titulo'>
  ) => {
    const newEntry: DailyEntry = {
      id: `custom-${Date.now()}`,
      dayNumber: allQuoteEntries.length + 1,
      tema: payload.tema,
      titulo: `Inspiración personal: ${payload.tema}`,
      reflexion: [
        `Has guardado esta palabra de aliento sobre "${payload.tema}" para volver a ella cada vez que tu corazón necesite recordar lo que da paz y fuerza.`,
        'Permite que estas palabras acompañen tu jornada con serenidad y confianza.'
      ],
      frase: payload.frase,
      autor: payload.autor,
      versiculo: payload.versiculo,
      cita: payload.cita,
      isCustom: true,
    };

    setCustomQuotes((prev) => {
      const updated = [...prev, newEntry];
      saveCustomQuotes(updated);
      return updated;
    });
  };

  const handleToggleDailyReminder = async () => {
    const nextValue = !dailyReminder;
    if (nextValue && typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        try {
          const perm = await Notification.requestPermission();
          if (perm === 'granted') {
            const todayQuote = allQuoteEntries[todayIndex];
            new Notification('Strong for Life · Aviso diario activado', {
              body: `"${todayQuote.frase}" — ${todayQuote.autor}`,
              icon: '/pwa-192x192.png',
            });
          }
        } catch {
          // Graceful fallback if notification API blocked in iframe
        }
      }
    }
    setDailyReminder(nextValue);
    setDailyReminderEnabled(nextValue);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#2C2B29]">
      <OfflineIndicator />

      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenQuotes={() => setIsQuotesModalOpen(true)}
        hasDailyReminder={dailyReminder}
      />

      <main className="pb-16 md:pb-0 md:pt-16">
        {activeTab === 'inicio' && (
          <HomeView
            entries={allQuoteEntries}
            todayIndex={todayIndex}
            userName={userName}
            showNamePrompt={showNamePrompt}
            onSaveName={handleSaveName}
            onContinueWithoutName={handleContinueWithoutName}
            onNavigate={setActiveTab}
            onOpenQuotes={() => setIsQuotesModalOpen(true)}
            onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
          />
        )}

        {activeTab === 'diario' && (
          <JournalView
            entries={journalEntries}
            userName={userName}
            onSaveName={handleSaveName}
            onAddEntry={handleAddJournalEntry}
            onDeleteEntry={handleDeleteJournalEntry}
          />
        )}

        {activeTab === 'chat' && (
          <ChatView
            messages={chatMessages}
            userName={userName}
            onSaveName={handleSaveName}
            onUpdateMessages={handleUpdateChatMessages}
            onResetChat={handleResetChat}
          />
        )}

        {activeTab === 'recursos' && <ResourcesView />}
      </main>

      <QuotesModal
        isOpen={isQuotesModalOpen}
        onClose={() => setIsQuotesModalOpen(false)}
        entries={allQuoteEntries}
        todayIndex={todayIndex}
        onAddCustomQuote={handleAddCustomQuote}
        dailyReminderEnabled={dailyReminder}
        onToggleDailyReminder={handleToggleDailyReminder}
      />

      <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />
    </div>
  );
}
