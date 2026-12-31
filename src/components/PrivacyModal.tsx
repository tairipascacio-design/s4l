import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#EAE6DC] bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F6F0] text-[#A68A38]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 id="privacy-modal-title" className="font-serif text-2xl font-semibold text-[#2C2B29]">
              Política de Privacidad
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#6E6B64] transition-colors hover:bg-[#F8F6F0] hover:text-[#2C2B29] cursor-pointer"
            aria-label="Cerrar política de privacidad"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#6E6B64]">
          <p>
            En <strong className="font-medium text-[#2C2B29]">Strong for Life</strong> creemos que cuidar tu alma requiere confianza y tranquilidad absoluta. Por eso diseñamos esta aplicación sin cuentas, sin contraseñas y sin rastreo publicitario.
          </p>
          <p>
            <strong className="font-medium text-[#2C2B29]">1. Tus datos permanecen en tu dispositivo:</strong> Tu nombre preferido, las entradas de tu diario emocional, tus frases personalizadas y tu historial de conversación se almacenan exclusivamente en el almacenamiento local (<code className="text-xs bg-[#F8F6F0] px-1.5 py-0.5 rounded">localStorage</code>) de tu navegador.
          </p>
          <p>
            <strong className="font-medium text-[#2C2B29]">2. Chat de apoyo:</strong> Cuando envías un mensaje en el Chat de apoyo, únicamente los últimos mensajes de esa charla se procesan en tiempo real para ofrecerte una respuesta empática. No creamos perfiles ni vendemos información.
          </p>
          <p>
            <strong className="font-medium text-[#2C2B29]">3. Control total:</strong> Puedes borrar tus notas del diario, limpiar el chat o cambiar tu nombre en cualquier momento con un solo clic.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-[#A68A38] py-3 text-sm font-medium text-white transition-colors hover:bg-[#8F752B] cursor-pointer"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
