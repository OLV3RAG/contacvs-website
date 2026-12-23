import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import honorariosImage from '../assets/images/actualizacion-honorarios-2027.jpg';
import { ANNOUNCEMENT_MODAL_ENABLED } from '../config/season';
import { buildWhatsAppUrl } from '../utils/fiscalLogic';

const SEEN_KEY = 'contacvs_honorarios_2027_seen';
/** El splash navideño permanece 1.8 s y se desvanece en 0.7 s. */
const SEASONAL_SPLASH_EXIT_MS = 2600;
/** Si un splash no se desmonta, el aviso igual aparece encima. */
const SPLASH_WAIT_LIMIT_MS = 4200;
const WHATSAPP_MESSAGE =
  'Hola, tengo una duda sobre la actualización de honorarios 2027.';

function readSeen(): boolean {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

function markSeen(): void {
  try {
    window.sessionStorage.setItem(SEEN_KEY, 'true');
  } catch {
    // Si el navegador bloquea sessionStorage, el aviso puede volver a mostrarse.
  }
}

function splashIsOnScreen(): boolean {
  return Boolean(
    document.querySelector('.season-splash') ||
      document.querySelector('[data-testid="splash-screen"]')
  );
}

/**
 * Aviso de honorarios 2027. Se abre una vez por sesión y permanece visible
 * hasta que la persona lo cierra. La marca de sesión solo se guarda al cerrar.
 */
export default function AnnouncementModal() {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ANNOUNCEMENT_MODAL_ENABLED || readSeen()) {
      return;
    }

    let timer = 0;
    const startedAt = Date.now();

    const revealWhenReady = () => {
      const waitedTooLong = Date.now() - startedAt >= SPLASH_WAIT_LIMIT_MS;
      if (splashIsOnScreen() && !waitedTooLong) {
        timer = window.setTimeout(revealWhenReady, 100);
        return;
      }
      setOpen(true);
    };

    const initialDelay = document.querySelector('.season-splash')
      ? SEASONAL_SPLASH_EXIT_MS
      : 0;
    timer = window.setTimeout(revealWhenReady, initialDelay);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleClose = () => {
    markSeen();
    setOpen(false);
  };

  if (!ANNOUNCEMENT_MODAL_ENABLED || !open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-[360px] overflow-hidden rounded-3xl border border-[#C5A059]/35 bg-black shadow-2xl sm:max-w-[400px]"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id={titleId} className="sr-only">
          Actualización de Honorarios 2027
        </h2>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Cerrar aviso"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition-colors hover:bg-[#9E2A2B]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <img
          src={honorariosImage}
          alt="Actualización de Honorarios 2027 - CVS Servicios Contables y Fiscales"
          width={943}
          height={1600}
          className="mx-auto block h-auto max-h-[72vh] w-full object-contain"
        />

        <div className="flex items-center justify-between gap-3 border-t border-[#C5A059]/20 bg-[#141414] px-4 py-3">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#C5A059] transition-colors hover:text-[#FAF9F6]"
          >
            ¿Dudas? Escríbenos
          </a>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-[#FAF9F6] transition-colors hover:border-[#C5A059]/50 hover:text-[#C5A059]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
