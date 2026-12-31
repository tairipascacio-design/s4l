import React, { useEffect, useState } from 'react';
import { BookOpen, Headphones, Square, Volume2, X } from 'lucide-react';
import { RESOURCE_FILTERS, RESOURCES } from '../data/resources';
import type { ResourceItem, ResourceTag } from '../types';
import { speakSpanish, stopSpeaking } from '../utils/speech';

export const ResourcesView: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'Todos' | ResourceTag>('Todos');
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const filteredResources =
    activeFilter === 'Todos'
      ? RESOURCES
      : RESOURCES.filter((item) => item.tag === activeFilter);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const closeModal = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setSelectedResource(null);
  };

  const handleToggleNarration = (resource: ResourceItem) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    const fullText = [
      resource.title,
      ...resource.paragraphs,
      `${resource.versiculo}. ${resource.cita}, Reina Valera 1960.`,
    ].join('. ');

    const ok = speakSpanish(fullText, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (ok) {
      setIsSpeaking(true);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-12 md:pt-12">
      {/* Header */}
      <div className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold text-[#2C2B29] sm:text-4xl">
          Recursos para tu alma
        </h1>
        <p className="mt-1.5 text-sm text-[#6E6B64] sm:text-base">
          Meditaciones, lecturas y reflexiones para fortalecerte
        </p>
      </div>

      {/* Horizontal Filter Pills */}
      <div
        className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label="Filtrar recursos por tema"
      >
        {RESOURCE_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#A68A38] text-white'
                  : 'border border-[#EAE6DC] bg-white text-[#6E6B64] hover:border-[#A68A38] hover:text-[#2C2B29]'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Grid of 8 Cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredResources.map((item) => {
          const Icon = item.format === 'meditacion' ? Headphones : BookOpen;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                stopSpeaking();
                setIsSpeaking(false);
                setSelectedResource(item);
              }}
              className="group flex flex-col justify-between rounded-2xl border border-[#EAE6DC] bg-white p-6 text-left transition-colors hover:border-[#A68A38]/70 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F6F0] text-[#A68A38] group-hover:bg-[#F3EFE4] transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-[#6E6B64]">
                    {item.tag}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-lg font-semibold leading-snug text-[#2C2B29] group-hover:text-[#A68A38] transition-colors">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#6E6B64]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#EAE6DC] pt-3 text-xs font-medium text-[#A68A38]">
                <span>{item.duration}</span>
                <span>Abrir →</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Reading / Meditation Modal */}
      {selectedResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE6DC] bg-white p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-[#6E6B64] transition-colors hover:bg-[#F8F6F0] hover:text-[#2C2B29] cursor-pointer"
              aria-label="Cerrar lectura"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-10">
              <div className="flex items-center gap-2 text-xs font-medium text-[#6E6B64]">
                <span className="text-[#A68A38]">{selectedResource.tag}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedResource.duration}</span>
              </div>

              <h2
                id="resource-modal-title"
                className="mt-2 font-serif text-2xl font-semibold text-[#2C2B29] sm:text-3xl"
              >
                {selectedResource.title}
              </h2>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => handleToggleNarration(selectedResource)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'bg-[#2C2B29] text-white'
                      : 'bg-[#A68A38] text-white hover:bg-[#8F752B]'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" />
                      <span>Detener narración</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      <span>
                        {selectedResource.format === 'meditacion'
                          ? 'Escuchar meditación guiada'
                          : 'Escuchar lectura por voz'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#2C2B29]/90">
              {selectedResource.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/80 p-5">
              <p className="text-[11px] font-semibold tracking-widest uppercase text-[#6E6B64]">
                Palabra para guardar · Reina Valera 1960
              </p>
              <p className="mt-2 font-serif text-base italic leading-relaxed text-[#2C2B29]">
                “{selectedResource.versiculo}”
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#A68A38]">
                — {selectedResource.cita}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
