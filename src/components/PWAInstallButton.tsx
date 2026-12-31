import React, { useState } from 'react';
import { Download, Share, X, WifiOff } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface PWAInstallButtonProps {
  variant?: 'header' | 'inline';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'header'
            ? 'inline-flex items-center gap-1.5 rounded-lg border border-[#EAE6DC] bg-white px-3 py-1.5 text-xs font-medium text-[#2C2B29] transition-colors hover:border-[#A68A38] hover:text-[#A68A38] whitespace-nowrap shrink-0 cursor-pointer'
            : 'inline-flex items-center gap-2 rounded-xl border border-[#EAE6DC] bg-white px-4 py-2.5 text-xs font-medium text-[#2C2B29] transition-colors hover:border-[#A68A38] hover:text-[#A68A38] whitespace-nowrap shrink-0 cursor-pointer'
        }
        aria-label="Instalar aplicación Strong for Life"
      >
        <Download className="h-3.5 w-3.5 text-[#A68A38]" />
        <span>Instalar app</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#EAE6DC] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3 id="ios-install-title" className="font-serif text-xl font-semibold text-[#2C2B29]">
                Instalar en iPhone o iPad
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#6E6B64] transition-colors hover:bg-[#F8F6F0] hover:text-[#2C2B29] cursor-pointer"
                aria-label="Cerrar guía de instalación"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#6E6B64]">
              Lleva Strong for Life siempre contigo en tu pantalla de inicio:
            </p>
            <ol className="mt-4 space-y-2.5 text-sm text-[#2C2B29]">
              <li className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F8F6F0] text-xs font-semibold text-[#A68A38]">
                  1
                </span>
                <span>
                  Toca el botón <strong className="font-semibold">Compartir</strong>{' '}
                  <Share className="inline h-3.5 w-3.5 text-[#A68A38]" /> en Safari.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F8F6F0] text-xs font-semibold text-[#A68A38]">
                  2
                </span>
                <span>
                  Desliza y selecciona <strong className="font-semibold">Agregar a inicio</strong>.
                </span>
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-6 w-full rounded-xl bg-[#A68A38] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8F752B] cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#EAE6DC] bg-white px-4 py-1.5 text-xs font-medium text-[#2C2B29] shadow-md"
    >
      <WifiOff className="h-3.5 w-3.5 text-[#A68A38]" />
      <span>Sin conexión — tu diario y reflexiones siguen disponibles</span>
    </div>
  );
};
