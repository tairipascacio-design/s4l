import React, { useEffect, useState } from 'react';
import {
  Bell,
  BellRing,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  Plus,
  Share2,
  X,
} from 'lucide-react';
import type { DailyEntry } from '../types';

interface QuotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: DailyEntry[];
  todayIndex: number;
  onAddCustomQuote: (entry: Omit<DailyEntry, 'id' | 'dayNumber' | 'reflexion' | 'titulo'>) => void;
  dailyReminderEnabled: boolean;
  onToggleDailyReminder: () => Promise<void> | void;
}

export const QuotesModal: React.FC<QuotesModalProps> = ({
  isOpen,
  onClose,
  entries,
  todayIndex,
  onAddCustomQuote,
  dailyReminderEnabled,
  onToggleDailyReminder,
}) => {
  const [activeIndex, setActiveIndex] = useState(todayIndex);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reminderFeedback, setReminderFeedback] = useState('');

  // Form states for "+ Agregar frase"
  const [tema, setTema] = useState('');
  const [frase, setFrase] = useState('');
  const [autor, setAutor] = useState('');
  const [versiculo, setVersiculo] = useState('');
  const [cita, setCita] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(todayIndex);
      setShowShareMenu(false);
      setCopied(false);
      setReminderFeedback('');
    }
  }, [isOpen, todayIndex]);

  if (!isOpen || entries.length === 0) return null;

  const safeIndex = ((activeIndex % entries.length) + entries.length) % entries.length;
  const current = entries[safeIndex];

  const shareText = `Strong for Life — ${current.tema}\n\n"${current.frase}" — ${current.autor}\n\n"${current.versiculo}" (${current.cita} · Reina Valera 1960)`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleShareClick = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Strong for Life — ${current.tema}`,
          text: shareText,
        });
        return;
      } catch {
        // Fallback to inline share options if user cancelled or unsupported
      }
    }
    setShowShareMenu((prev) => !prev);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tema.trim() || !frase.trim() || !autor.trim() || !versiculo.trim() || !cita.trim()) {
      setFormError('Por favor completa todos los campos para guardar tu frase.');
      return;
    }
    onAddCustomQuote({
      tema: tema.trim(),
      frase: frase.trim(),
      autor: autor.trim(),
      versiculo: versiculo.trim(),
      cita: cita.trim(),
      isCustom: true,
    });
    setTema('');
    setFrase('');
    setAutor('');
    setVersiculo('');
    setCita('');
    setFormError('');
    setShowAddForm(false);
    setActiveIndex(entries.length); // jump to newly added quote
  };

  const handleReminderClick = async () => {
    await onToggleDailyReminder();
    setReminderFeedback(
      !dailyReminderEnabled
        ? 'Aviso diario activado en este navegador.'
        : 'Aviso diario desactivado.'
    );
    setTimeout(() => setReminderFeedback(''), 3000);
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quotes-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#EAE6DC] bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-[#6E6B64] transition-colors hover:bg-[#F8F6F0] hover:text-[#2C2B29] cursor-pointer"
          aria-label="Cerrar modal de frases"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center pr-6 pl-6">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F6F0] text-[#A68A38]">
            <Bell className="h-5 w-5" />
          </div>
          <h2 id="quotes-modal-title" className="font-serif text-2xl font-semibold text-[#2C2B29]">
            Tu frase de hoy
          </h2>
          <p className="mt-1 text-sm text-[#6E6B64]">
            Una frase nueva te espera cada día
          </p>
        </div>

        {/* Navigation between days / custom quotes */}
        <div className="mt-5 flex items-center justify-between border-y border-[#EAE6DC] py-2.5 text-xs text-[#6E6B64]">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => prev - 1)}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1 font-medium hover:bg-[#F8F6F0] hover:text-[#2C2B29] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Anterior</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#F3EFE4] px-3 py-1 font-medium text-[#7D6523]">
              Tema: {current.tema}
            </span>
            <span className="tabular-nums text-[#6E6B64]">
              {safeIndex + 1} / {entries.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => prev + 1)}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1 font-medium hover:bg-[#F8F6F0] hover:text-[#2C2B29] cursor-pointer"
          >
            <span>Siguiente</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Quote & Closing Verse */}
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#A68A38]">
              Voces que inspiran
            </p>
            <blockquote className="mt-2 font-serif text-xl italic leading-relaxed text-[#2C2B29]">
              “{current.frase}”
            </blockquote>
            <p className="mt-2 text-sm font-medium text-[#6E6B64]">
              — {current.autor}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/75 p-4">
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#6E6B64]">
              Palabra del día · Reina Valera 1960
            </p>
            <p className="mt-2 font-serif text-base italic leading-relaxed text-[#2C2B29]">
              “{current.versiculo}”
            </p>
            <p className="mt-1.5 text-xs font-semibold text-[#A68A38]">
              — {current.cita}
            </p>
          </div>
        </div>

        {/* Action Row: Share & + Agregar frase */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleShareClick}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#EAE6DC] bg-white px-4 py-2 text-sm font-medium text-[#2C2B29] transition-colors hover:border-[#A68A38] hover:text-[#A68A38] cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>Compartir</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-[#6E6B64] transition-colors hover:bg-[#F8F6F0] hover:text-[#2C2B29] cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#A68A38]" />
            <span>Agregar frase</span>
          </button>
        </div>

        {showShareMenu && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/60 p-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE6DC] bg-white px-3 py-2 text-xs font-medium text-[#2C2B29] hover:border-[#A68A38] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#A68A38]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copiada al portapapeles' : 'Copiar frase'}</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE6DC] bg-white px-3 py-2 text-xs font-medium text-[#2C2B29] hover:border-[#A68A38]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#A68A38]" />
              <span>Enviar por WhatsApp</span>
            </a>
          </div>
        )}

        {/* Inline Add Custom Quote Form */}
        {showAddForm && (
          <form onSubmit={handleAddSubmit} className="mt-5 space-y-3 rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/65 p-4">
            <p className="font-serif text-base font-semibold text-[#2C2B29]">
              Añadir frase personal
            </p>
            <input
              type="text"
              value={tema}
              onChange={(e) => setTema(e.target.value)}
              placeholder="Tema (ej. Gratitud, Esperanza)"
              className="w-full rounded-lg border border-[#EAE6DC] bg-white px-3 py-2 text-sm text-[#2C2B29] focus:border-[#A68A38] focus:outline-none"
            />
            <textarea
              rows={2}
              value={frase}
              onChange={(e) => setFrase(e.target.value)}
              placeholder="Frase célebre inspiradora..."
              className="w-full rounded-lg border border-[#EAE6DC] bg-white px-3 py-2 text-sm text-[#2C2B29] focus:border-[#A68A38] focus:outline-none"
            />
            <input
              type="text"
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              placeholder="Autor de la frase"
              className="w-full rounded-lg border border-[#EAE6DC] bg-white px-3 py-2 text-sm text-[#2C2B29] focus:border-[#A68A38] focus:outline-none"
            />
            <textarea
              rows={2}
              value={versiculo}
              onChange={(e) => setVersiculo(e.target.value)}
              placeholder="Versículo Reina Valera 1960..."
              className="w-full rounded-lg border border-[#EAE6DC] bg-white px-3 py-2 text-sm text-[#2C2B29] focus:border-[#A68A38] focus:outline-none"
            />
            <input
              type="text"
              value={cita}
              onChange={(e) => setCita(e.target.value)}
              placeholder="Cita bíblica (ej. Salmos 23:1)"
              className="w-full rounded-lg border border-[#EAE6DC] bg-white px-3 py-2 text-sm text-[#2C2B29] focus:border-[#A68A38] focus:outline-none"
            />
            {formError && <p className="text-xs text-red-700">{formError}</p>}
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-lg border border-[#EAE6DC] bg-white px-3.5 py-2 text-xs font-medium text-[#6E6B64] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#A68A38] px-4 py-2 text-xs font-medium text-white hover:bg-[#8F752B] cursor-pointer"
              >
                Guardar frase
              </button>
            </div>
          </form>
        )}

        {/* Primary Wide Gold Button */}
        <button
          type="button"
          onClick={handleReminderClick}
          className={`mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-colors cursor-pointer ${
            dailyReminderEnabled
              ? 'border border-[#A68A38] bg-[#F3EFE4] text-[#7D6523] hover:bg-[#EAE3CE]'
              : 'bg-[#A68A38] text-white hover:bg-[#8F752B]'
          }`}
        >
          {dailyReminderEnabled ? (
            <>
              <BellRing className="h-4 w-4" />
              <span>Aviso diario activado ✓</span>
            </>
          ) : (
            <>
              <Bell className="h-4 w-4" />
              <span>Activar aviso diario</span>
            </>
          )}
        </button>

        {reminderFeedback && (
          <p className="mt-2 text-center text-xs text-[#7D6523]">{reminderFeedback}</p>
        )}
      </div>
    </div>
  );
};
