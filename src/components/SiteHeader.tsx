import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import { cn } from '@/lib/utils';
import logo from '@/assets/logo-web.png';

const NAV = [
  { id: 'accommodation', pt: 'Hospedagem', en: 'Stay', es: 'Alojamiento', fr: 'Hébergement' },
  { id: 'itinerary', pt: 'Roteiro', en: 'Itinerary', es: 'Itinerario', fr: 'Itinéraire' },
  { id: 'extras', pt: 'Opcionais', en: 'Extras', es: 'Opcionales', fr: 'Options' },
  { id: 'packages', pt: 'Pacotes', en: 'Packages', es: 'Paquetes', fr: 'Forfaits' },
  { id: 'gallery', pt: 'Galeria', en: 'Gallery', es: 'Galería', fr: 'Galerie' },
  { id: 'contact', pt: 'Contato', en: 'Contact', es: 'Contacto', fr: 'Contact' },
];

export function SiteHeader() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Solid header once the page leaves the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently on screen
  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(s => obs.observe(s));
    const onTop = () => { if (window.scrollY < window.innerHeight * 0.5) setActive(null); };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener('scroll', onTop); };
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500',
          scrolled || menuOpen
            ? 'bg-abyss/90 shadow-[0_1px_0_hsl(0_0%_100%/0.08)] backdrop-blur-xl'
            : 'bg-transparent'
        )}
      >
        <div
          className={cn(
            'container flex items-center justify-between transition-[height] duration-500',
            scrolled ? 'h-16' : 'h-20 md:h-24'
          )}
        >
          <a href="#top" className="shrink-0" aria-label="The Best of Angra">
            <img
              src={logo}
              alt="The Best of Angra"
              className={cn('w-auto transition-[height] duration-500', scrolled ? 'h-9' : 'h-11 md:h-14')}
              style={{ mixBlendMode: 'screen' }}
            />
          </a>

          <nav className="hidden lg:block" aria-label={t('Seções', 'Sections', 'Secciones', 'Sections')}>
            <ul className="flex items-center gap-1">
              {NAV.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={cn(
                      'relative block px-3.5 py-2 text-[15px] font-medium transition-colors',
                      'after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-px after:origin-left after:bg-secondary after:transition-transform after:duration-500',
                      active === item.id
                        ? 'text-white after:scale-x-100'
                        : 'text-white/75 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                    )}
                  >
                    {t(item.pt, item.en, item.es, item.fr)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageToggle />
            <a href="#packages" className="btn-sun hidden !px-5 !py-2.5 !text-sm sm:inline-flex">
              {t('Reservar', 'Book now', 'Reservar', 'Réserver')}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(o => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('Fechar menu', 'Close menu', 'Cerrar menú', 'Fermer le menu') : t('Abrir menu', 'Open menu', 'Abrir menú', 'Ouvrir le menu')}
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 z-40 bg-abyss/95 backdrop-blur-xl transition-[opacity,visibility] duration-500 lg:hidden',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        )}
      >
        <nav className="container flex h-full flex-col justify-center gap-1 pt-16">
          {NAV.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className={cn(
                'font-display py-2 text-4xl font-extrabold tracking-tight text-white transition-[opacity,transform] duration-700',
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              )}
              style={{ transitionDelay: menuOpen ? `${120 + i * 60}ms` : '0ms', transitionTimingFunction: 'var(--ease-out-expo)' }}
            >
              {t(item.pt, item.en, item.es, item.fr)}
            </a>
          ))}
          <a
            href="#packages"
            onClick={() => setMenuOpen(false)}
            className={cn('btn-sun mt-8 self-start transition-opacity duration-700', menuOpen ? 'opacity-100' : 'opacity-0')}
            style={{ transitionDelay: menuOpen ? '520ms' : '0ms' }}
          >
            {t('Montar meu pacote', 'Build my package', 'Armar mi paquete', 'Créer mon forfait')}
          </a>
        </nav>
      </div>
    </>
  );
}
