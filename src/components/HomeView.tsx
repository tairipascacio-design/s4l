import React, { useState } from 'react';
import {
  ArrowRight,
  BookHeart,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  MessageCircleHeart,
  RotateCcw,
} from 'lucide-react';
import type { ActiveTab, DailyEntry } from '../types';
import { formatSpanishDate } from '../utils/storage';
import { NamePersonalizationCard } from './NamePersonalizationCard';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeViewProps {
  entries: DailyEntry[];
  todayIndex: number;
  userName: string;
  showNamePrompt: boolean;
  onSaveName: (name: string) => void;
  onContinueWithoutName: () => void;
  onNavigate: (tab: ActiveTab) => void;
  onOpenQuotes: () => void;
  onOpenPrivacy: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  entries,
  todayIndex,
  userName,
  showNamePrompt,
  onSaveName,
  onContinueWithoutName,
  onNavigate,
  onOpenQuotes,
  onOpenPrivacy,
}) => {
  const [selectedDayOffset, setSelectedDayOffset] = useState(0);

  const safeIndex =
    (((todayIndex + selectedDayOffset) % entries.length) + entries.length) % entries.length;
  const activeEntry = entries[safeIndex];
  const todayFormatted = formatSpanishDate();

  const spaceCards = [
    {
      title: 'Diario emocional',
      description: 'Registra cómo te sientes y guarda tus pensamientos en un espacio privado.',
      icon: BookHeart,
      action: () => onNavigate('diario'),
      interactive: true,
    },
    {
      title: 'Chat de apoyo',
      description: 'Conversa con nuestra IA que escucha sin juzgar y aconseja con el corazón.',
      icon: MessageCircleHeart,
      action: () => onNavigate('chat'),
      interactive: true,
    },
    {
      title: 'Recursos',
      description: 'Meditaciones, lecturas y videos para fortalecer tu alma.',
      icon: Compass,
      action: () => onNavigate('recursos'),
      interactive: true,
    },
    {
      title: '100% gratuito',
      description: 'Todo es gratis. Tú solo necesitas apoyo; del resto nos encargamos nosotros.',
      icon: Heart,
      action: () => onNavigate('chat'),
      interactive: false,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8 pb-12 md:pt-14 md:pb-16">
      {/* 1. Centered Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#A68A38]">
          STRONG FOR LIFE
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#2C2B29] sm:text-5xl md:text-6xl text-balance leading-[1.12]">
          {userName ? `${userName}, recuerda tu luz siempre` : 'Recuerda tu luz siempre'}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#6E6B64] sm:text-lg">
          Un espacio gratuito para fortalecer el alma. Palabras de aliento, apoyo sin juicio y compañía cuando más la necesitas.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate('chat')}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#A68A38] px-7 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#8F752B] whitespace-nowrap cursor-pointer"
          >
            <span>Comenzar gratis</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('recursos')}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl border border-[#EAE6DC] bg-white px-7 py-3 text-sm font-medium text-[#2C2B29] transition-colors hover:border-[#A68A38] hover:text-[#A68A38] whitespace-nowrap cursor-pointer"
          >
            Explorar recursos
          </button>
        </div>

        <div className="mt-4 flex justify-center md:hidden">
          <PWAInstallButton variant="inline" />
        </div>
      </section>

      {/* First-visit friendly personalization card (zero login) */}
      {showNamePrompt && (
        <section className="mx-auto mt-10 max-w-3xl">
          <NamePersonalizationCard
            currentName={userName}
            onSaveName={onSaveName}
            onContinueWithoutName={onContinueWithoutName}
          />
        </section>
      )}

      {/* 2. Reflexión del día + Voces que inspiran / Palabra del día */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Reflexión del día */}
        <article className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#EAE6DC] bg-white p-6 sm:p-8 shadow-[0_2px_14px_rgba(44,43,41,0.03)]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#6E6B64]">
                {selectedDayOffset === 0 ? todayFormatted : `Lectura · Día ${activeEntry.dayNumber}`}
              </span>
              <span className="rounded-full bg-[#F3EFE4] px-3.5 py-1 text-xs font-medium text-[#7D6523]">
                Tema de hoy: {activeEntry.tema}
              </span>
            </div>

            <p className="mt-5 text-[11px] font-semibold tracking-widest uppercase text-[#A68A38]">
              Reflexión del día
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#2C2B29] sm:text-3xl text-balance">
              {activeEntry.titulo}
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#6E6B64]">
              <p>{activeEntry.reflexion[0]}</p>
              <p>{activeEntry.reflexion[1]}</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE6DC] pt-4 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDayOffset((prev) => prev - 1)}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#EAE6DC] bg-[#F8F6F0]/60 px-3 py-1.5 font-medium text-[#2C2B29] transition-colors hover:border-[#A68A38] cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedDayOffset((prev) => prev + 1)}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#EAE6DC] bg-[#F8F6F0]/60 px-3 py-1.5 font-medium text-[#2C2B29] transition-colors hover:border-[#A68A38] cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {selectedDayOffset !== 0 ? (
              <button
                type="button"
                onClick={() => setSelectedDayOffset(0)}
                className="inline-flex min-h-[38px] items-center gap-1.5 font-medium text-[#A68A38] hover:text-[#8F752B] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Volver al día de hoy</span>
              </button>
            ) : (
              <span className="tabular-nums text-[#6E6B64]">
                Día {safeIndex + 1} de {entries.length}
              </span>
            )}
          </div>
        </article>

        {/* Voces que inspiran + Palabra del día */}
        <article className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#EAE6DC] bg-white p-6 sm:p-8 shadow-[0_2px_14px_rgba(44,43,41,0.03)]">
          <div>
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#A68A38]">
              VOCES QUE INSPIRAN
            </p>
            <blockquote className="mt-3 font-serif text-xl italic leading-relaxed text-[#2C2B29]">
              “{activeEntry.frase}”
            </blockquote>
            <p className="mt-2.5 text-sm font-medium text-[#6E6B64]">
              — {activeEntry.autor}
            </p>

            <div className="my-6 h-px bg-[#EAE6DC]" />

            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#6E6B64]">
              PALABRA DEL DÍA · REINA VALERA 1960
            </p>
            <p className="mt-3 font-serif text-lg italic leading-relaxed text-[#2C2B29]">
              “{activeEntry.versiculo}”
            </p>
            <p className="mt-2 text-xs font-semibold tracking-wide text-[#A68A38]">
              — {activeEntry.cita}
            </p>
          </div>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={onOpenQuotes}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/70 px-4 py-2 text-xs font-medium text-[#2C2B29] transition-colors hover:border-[#A68A38] hover:text-[#A68A38] cursor-pointer"
            >
              <span>Compartir o agregar frases</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      </section>

      {/* 3. Sección "Aquí tienes un espacio para ti" (2x2 on desktop, 1 col on mobile) */}
      <section className="mt-16">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#2C2B29] sm:text-3xl">
            Aquí tienes un espacio para ti
          </h2>
          <p className="mt-2 text-sm text-[#6E6B64] sm:text-base">
            Herramientas sencillas y privadas para cuidar tu corazón cada día.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {spaceCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.action}
                className="group flex items-start gap-4 rounded-2xl border border-[#EAE6DC] bg-white p-6 text-left transition-colors hover:border-[#A68A38]/60 cursor-pointer"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F6F0] text-[#A68A38] transition-colors group-hover:bg-[#F3EFE4]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg font-semibold text-[#2C2B29] group-hover:text-[#A68A38] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E6B64]">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Banner de cierre */}
      <section className="mt-16 rounded-2xl border border-[#EAE6DC] bg-white px-6 py-10 text-center sm:px-12 sm:py-12">
        <h2 className="font-serif text-2xl font-semibold text-[#2C2B29] sm:text-3xl">
          No estás solo en esto
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6E6B64] sm:text-base">
          Sea lo que sea que estés atravesando, aquí hay alguien que escucha. Sin señalamientos, sin desprecio, solo apoyo genuino.
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => onNavigate('chat')}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#A68A38] px-7 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#8F752B] whitespace-nowrap cursor-pointer"
          >
            <span>Únete a Strong for Life</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 5. Versículo destacado al pie */}
      <section className="mx-auto mt-14 max-w-2xl text-center">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A68A38]">
          REINA VALERA 1960
        </p>
        <p className="mt-3 font-serif text-lg italic leading-relaxed text-[#2C2B29] sm:text-xl">
          “Las misericordias de Jehová son nuevas cada mañana; grande es tu fidelidad.” — Lamentaciones 3:22-23
        </p>
      </section>

      {/* 6. Footer */}
      <footer className="mt-14 border-t border-[#EAE6DC] pt-8 text-center">
        <p className="font-serif text-base font-semibold text-[#2C2B29]">
          Strong for Life
        </p>
        <p className="mt-1 text-xs text-[#6E6B64]">
          Fortaleciendo almas, un corazón a la vez.
        </p>
        <div className="mt-3">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-xs font-medium text-[#6E6B64] underline underline-offset-4 transition-colors hover:text-[#A68A38] cursor-pointer"
          >
            Política de Privacidad
          </button>
        </div>
      </footer>
    </div>
  );
};
