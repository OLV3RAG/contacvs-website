import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  DEFAULT_WHATSAPP_MESSAGE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  TIKTOK_HANDLE,
  TIKTOK_URL,
  buildWhatsAppUrl,
} from '../utils/fiscalLogic';
import { EXECUTIVE_EASE, PRIMARY_CTA_CLASS } from './MotionPrimitives';
import { useSeasonalTheme } from '../hooks/useSeasonalTheme';
import ChristmasLights from './ChristmasLights';
import { SeasonSeal } from './SeasonOrnaments';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';
import logoOscuro from '../assets/images/logo-negro.png';

interface NavbarProps {
  onNavigateContact: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios', id: 'servicios' },
  { label: 'Diagnóstico', href: '#diagnostico', id: 'diagnostico' },
  { label: 'Proceso', href: '#proceso', id: 'proceso' },
  { label: 'Confianza', href: '#confianza', id: 'confianza' },
];

export default function Navbar({
  onNavigateContact,
  onNavigateSection,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { theme, christmasActive } = useSeasonalTheme();
  const newYear = theme === 'newyear';
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMenuOpen(false);
    if (onNavigateSection) {
      event.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  const handleCtaClick = () => {
    setMenuOpen(false);
    onNavigateContact();
  };

  return (
    <header
      className={`inset-x-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border-b ${
        newYear ? 'sticky top-0 z-50' : 'fixed top-0 z-40'
      } ${
        scrolled || menuOpen
          ? 'backdrop-blur-md bg-[#18181B]/90 border-[#C5A059]/30 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#inicio"
          onClick={(e) => handleSectionLinkClick(e, 'inicio')}
          className="inline-flex min-w-0 items-center gap-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#FAF9F6] transition-colors duration-200 hover:text-[#C5A059] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] sm:text-xs md:text-sm md:tracking-[0.14em]"
        >
          {christmasActive ? (
            <SeasonSeal alt="Logotipo CVS" className="h-9 w-9 sm:h-10 sm:w-10" />
          ) : (
            <span className="shrink-0 overflow-hidden rounded-lg border border-[#C5A059]/25 bg-black">
              <img
                src={logoOscuro}
                alt="Logotipo CVS"
                className="block h-9 w-auto object-contain"
              />
            </span>
          )}
          <span className="hidden truncate sm:inline">CVS · SERVICIOS CONTABLES Y FISCALES</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionLinkClick(e, link.id)}
              className="hover:text-[#FAF9F6] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide rounded whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${PRIMARY_CTA_CLASS}`}
          >
            Agendar asesoría
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded border border-zinc-700 text-[#FAF9F6] transition-colors hover:border-[#C5A059] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] lg:hidden"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
            transition={{ duration: 0.25, ease: EXECUTIVE_EASE }}
            className="lg:hidden bg-[#141416]/95 backdrop-blur-md border-t border-[#C5A059]/25 px-4 py-5 space-y-3"
          >
            <nav aria-label="Menú móvil" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSectionLinkClick(e, link.id)}
                  className="flex min-h-[48px] items-center rounded px-3 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-900/70 hover:text-[#C5A059]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-3 border-t border-zinc-800 space-y-2.5">
              <button
                type="button"
                onClick={handleCtaClick}
                className={`min-h-[48px] w-full rounded px-4 py-3 text-sm font-semibold cursor-pointer ${PRIMARY_CTA_CLASS}`}
              >
                Agenda una asesoría fiscal
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full py-2.5 px-4 text-sm font-medium rounded border border-zinc-700 hover:border-[#25D366] text-[#FAF9F6] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Contacto directo por WhatsApp</span>
              </a>

              <div className="flex items-center justify-center gap-5 pt-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1A6] hover:text-[#C5A059] transition-colors py-1.5"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1A6] hover:text-[#C5A059] transition-colors py-1.5"
                >
                  <TikTokIcon className="w-4 h-4" />
                  <span>{TIKTOK_HANDLE}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Reading Progress Bar */}
      {christmasActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-gradient-to-r from-transparent via-[#C5A059]/40 to-transparent"
        />
      )}

      {christmasActive && !menuOpen && <ChristmasLights />}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 h-[2px] overflow-hidden bg-white/5 ${
          christmasActive ? 'bottom-px' : 'bottom-0'
        }`}
      >
        <motion.div
          data-testid="reading-progress-bar"
          style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#C5A059] via-[#E0B96B] to-[#9E2A2B]"
        />
      </div>
    </header>
  );
}
