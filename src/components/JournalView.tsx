import React, { useState } from 'react';
import { Check, Pencil, Trash2 } from 'lucide-react';
import type { JournalEntry } from '../types';
import { formatSpanishDate } from '../utils/storage';
import { NamePersonalizationCard } from './NamePersonalizationCard';

interface EmotionOption {
  id: string;
  label: string;
  emoji: string;
}

const EMOTIONS: EmotionOption[] = [
  { id: 'feliz', label: 'Feliz', emoji: '😊' },
  { id: 'triste', label: 'Triste', emoji: '😢' },
  { id: 'ansioso', label: 'Ansioso', emoji: '😰' },
  { id: 'esperanzado', label: 'Esperanzado', emoji: '🌱' },
  { id: 'cansado', label: 'Cansado', emoji: '😴' },
  { id: 'enojado', label: 'Enojado', emoji: '😠' },
  { id: 'agradecido', label: 'Agradecido', emoji: '🙏' },
  { id: 'confundido', label: 'Confundido', emoji: '😕' },
  { id: 'en-paz', label: 'En paz', emoji: '🕊️' },
  { id: 'solo', label: 'Solo', emoji: '🫂' },
];

interface JournalViewProps {
  entries: JournalEntry[];
  userName: string;
  onSaveName: (name: string) => void;
  onAddEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  entries,
  userName,
  onSaveName,
  onAddEntry,
  onDeleteEntry,
}) => {
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionOption | null>(null);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [editingName, setEditingName] = useState(false);

  const todayFormatted = formatSpanishDate();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmotion) {
      setErrorMsg('Elige primero cómo te sientes hoy.');
      return;
    }
    const newEntry: JournalEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      dateISO: new Date().toISOString(),
      dateFormatted: formatSpanishDate(),
      emotionId: selectedEmotion.id,
      emotionLabel: selectedEmotion.label,
      emotionEmoji: selectedEmotion.emoji,
      note: note.trim(),
    };
    onAddEntry(newEntry);
    setSelectedEmotion(null);
    setNote('');
    setErrorMsg('');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-8 pb-12 md:pt-12">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[#2C2B29] sm:text-4xl">
            Mi diario emocional
          </h1>
          <p className="mt-1.5 text-sm text-[#6E6B64] sm:text-base">
            Un espacio privado para ti. ¿Cómo te sientes hoy?
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEditingName((prev) => !prev)}
          className="inline-flex min-h-[38px] self-start sm:self-auto items-center gap-1.5 rounded-xl border border-[#EAE6DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#6E6B64] transition-colors hover:border-[#A68A38] hover:text-[#2C2B29] cursor-pointer"
        >
          <Pencil className="h-3.5 w-3.5 text-[#A68A38]" />
          <span>{userName ? `Nombre: ${userName}` : 'Personalizar nombre'}</span>
        </button>
      </div>

      {editingName && (
        <div className="mt-5">
          <NamePersonalizationCard
            compact
            currentName={userName}
            onSaveName={onSaveName}
            onClose={() => setEditingName(false)}
          />
        </div>
      )}

      {/* Entry Form Card */}
      <form
        onSubmit={handleSave}
        className="mt-6 rounded-2xl border border-[#EAE6DC] bg-white p-6 sm:p-8 shadow-[0_2px_14px_rgba(44,43,41,0.03)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE6DC] pb-4">
          <span className="text-xs font-medium text-[#6E6B64]">{todayFormatted}</span>
          {userName && (
            <span className="text-xs text-[#6E6B64]">Espacio personal de {userName}</span>
          )}
        </div>

        <p className="mt-5 text-sm font-medium text-[#2C2B29]">
          Elige la emoción que mejor describe este momento:
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {EMOTIONS.map((emotion) => {
            const isSelected = selectedEmotion?.id === emotion.id;
            return (
              <button
                key={emotion.id}
                type="button"
                onClick={() => {
                  setSelectedEmotion(emotion);
                  setErrorMsg('');
                }}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#A68A38] bg-[#F3EFE4] text-[#2C2B29]'
                    : 'border-[#EAE6DC] bg-[#F8F6F0]/45 text-[#6E6B64] hover:border-[#A68A38]/50 hover:text-[#2C2B29]'
                }`}
              >
                <span className="text-xl leading-none" aria-hidden="true">
                  {emotion.emoji}
                </span>
                <span className="whitespace-nowrap">{emotion.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <label htmlFor="journal-notes" className="block text-sm font-medium text-[#2C2B29]">
            Tus notas
          </label>
          <textarea
            id="journal-notes"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Escribe lo que sientes, lo que piensas, lo que necesitas soltar..."
            className="mt-2 w-full rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/50 p-4 text-sm leading-relaxed text-[#2C2B29] placeholder:text-[#6E6B64]/75 focus:border-[#A68A38] focus:bg-white focus:outline-none"
          />
        </div>

        {errorMsg && <p className="mt-2 text-xs text-red-700">{errorMsg}</p>}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D6523]">
              <Check className="h-4 w-4" />
              <span>Entrada guardada en tu dispositivo</span>
            </span>
          ) : (
            <span className="text-xs text-[#6E6B64]">
              Solo tú puedes ver lo que escribes aquí.
            </span>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#A68A38] px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8F752B] cursor-pointer"
          >
            Guardar
          </button>
        </div>
      </form>

      {/* History Section */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-semibold text-[#2C2B29]">
          Tu historial
        </h2>

        {entries.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-[#EAE6DC] bg-white p-8 text-center">
            <p className="text-sm text-[#6E6B64]">
              Aún no tienes entradas. Tu primer paso es elegir cómo te sientes hoy.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-[#EAE6DC] bg-white p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F6F0] text-xl"
                      aria-hidden="true"
                    >
                      {entry.emotionEmoji}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#2C2B29]">
                        {entry.emotionLabel}
                      </p>
                      <p className="text-xs text-[#6E6B64]">{entry.dateFormatted}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6E6B64] transition-colors hover:bg-[#F8F6F0] hover:text-red-700 cursor-pointer"
                    aria-label={`Borrar entrada del ${entry.dateFormatted}`}
                    title="Borrar entrada"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {entry.note && (
                  <p className="mt-3.5 whitespace-pre-wrap text-sm leading-relaxed text-[#2C2B29]/90">
                    {entry.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
