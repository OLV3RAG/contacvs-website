import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import honorariosImage from '../assets/images/actualizacion-honorarios-2027.jpg';
import { ANNOUNCEMENT_MODAL_ENABLED } from '../config/season';
import { buildWhatsAppUrl } from '../utils/fiscalLogic';

const SEEN_KEY = 'contacvs_honorarios_2027_seen';
/** Margen tras la salida del splash navideño (1.8 s en pantalla + 0.7 s de fundido). */
const SEASONAL_SPLASH_EXIT_MS = 2200;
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
    // Si el navegador bloquea sessionStorage, el aviso simplemente puede volver a aparecer.
  }
}

/**
 * Aviso de honorarios 2027. Se muestra una vez por sesión y, si el splash
 * navideño está en pantalla, espera a que termine su salida.
 */
export default function AnnouncementModal() {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!ANNOUNCEMENT_MODAL_ENABLED || readSeen()) {
      return;
    }

    let cancelled = false;
    let timer = 0;

    const splashVisible = () =>
      Boolean(
        document.querySelector('.season-splash') ||
          document.querySelector('[data-testid="splash-screen"]')
      );

    const reveal = () => {
      if (cancelled) {
        return;
      }
      if (splashVisible()) {
        timer = window.setTimeout(reveal, 80);
        return;
      }
      setOpen(true);
    };

    // El splash navideño marca la sesión al montarse, así que la espera se decide por lo que ya está en pantalla.
    const seasonalSplashVisible = Boolean(document.querySelector('.season-splash'));
    timer = window.setTimeout(
      reveal,
      seasonalSplashVisible ? SEASONAL_SPLASH_EXIT_MS : 0
    );

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const frame = window.requestAnimationFrame(() => setEntered(true));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        markSeen();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const close = () => {
    markSeen();
    setOpen(false);
  };

  if (!ANNOUNCEMENT_MODAL_ENABLED || !open) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm transition-opacity duration-300 ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative w-full max-w-[360px] overflow-hidden rounded-3xl border border-[#C5A059]/35 bg-black shadow-2xl transition-[opacity,transform] duration-300 sm:max-w-[400px] ${
          entered ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id={titleId} className="sr-only">
          Actualización de Honorarios 2027
        </h2>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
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
            onClick={close}
            className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-[#FAF9F6] transition-colors hover:border-[#C5A059]/50 hover:text-[#C5A059]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
