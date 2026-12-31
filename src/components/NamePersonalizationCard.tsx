import React, { useState } from 'react';
import { UserRound, Check } from 'lucide-react';

interface NamePersonalizationCardProps {
  currentName: string;
  onSaveName: (name: string) => void;
  onContinueWithoutName?: () => void;
  compact?: boolean;
  onClose?: () => void;
}

export const NamePersonalizationCard: React.FC<NamePersonalizationCardProps> = ({
  currentName,
  onSaveName,
  onContinueWithoutName,
  compact = false,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(currentName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveName(nameInput.trim());
    onClose?.();
  };

  return (
    <div
      className={`rounded-2xl border border-[#EAE6DC] bg-white ${
        compact ? 'p-4' : 'p-6 sm:p-7'
      } shadow-[0_2px_12px_rgba(44,43,41,0.03)]`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8F6F0] text-[#A68A38]">
          <UserRound className="h-4.5 w-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-lg font-medium text-[#2C2B29]">
            ¿Cómo te gustaría que te llamemos?
          </h3>
          <p className="mt-1 text-sm text-[#6E6B64]">
            Tu nombre se guarda solo en tu dispositivo para saludarte con cercanía. Es totalmente opcional.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Escribe tu nombre o apodo (opcional)"
              maxLength={40}
              className="w-full flex-1 rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm text-[#2C2B29] placeholder:text-[#6E6B64]/70 focus:border-[#A68A38] focus:bg-white focus:outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#A68A38] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#8F752B] whitespace-nowrap cursor-pointer"
              >
                <Check className="h-4 w-4" />
                <span>Guardar</span>
              </button>
              {onContinueWithoutName && (
                <button
                  type="button"
                  onClick={() => {
                    onContinueWithoutName();
                    onClose?.();
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#EAE6DC] bg-white px-4 py-2 text-sm font-medium text-[#6E6B64] transition-colors hover:border-[#2C2B29]/20 hover:text-[#2C2B29] whitespace-nowrap cursor-pointer"
                >
                  Continuar sin nombre
                </button>
              )}
              {!onContinueWithoutName && onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#EAE6DC] bg-white px-4 py-2 text-sm font-medium text-[#6E6B64] transition-colors hover:text-[#2C2B29] whitespace-nowrap cursor-pointer"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
