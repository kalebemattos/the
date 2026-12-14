import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Instagram, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Reveal } from './Reveal';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import heroImage from '@/assets/hero-angra.jpg';
import day2 from '@/assets/day2-boat-tour.jpg';
import day3 from '@/assets/day3-waterfall.jpg';
import day4 from '@/assets/day4-beach.jpg';
import day5 from '@/assets/day5-paraty.jpg';
import day7 from '@/assets/day7-relaxation.jpg';
import day9 from '@/assets/day9-sunset-boat.jpg';

const STATIC_IMAGES = [
  { src: heroImage, alt: 'Angra dos Reis Aerial View' },
  { src: day2, alt: 'Boat Tour' },
  { src: day3, alt: 'Waterfall' },
  { src: day4, alt: 'Beach' },
  { src: day5, alt: 'Paraty' },
  { src: day7, alt: 'Relaxation' },
  { src: day9, alt: 'Sunset' },
];

export function Gallery() {
  const { t } = useLanguage();
  const [images, setImages] = useState<{ src: string; alt: string }[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [cols, setCols] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        // Look for a site gallery named 'galeria-principal' (no house_id)
        const { data: gallery } = await supabase
          .from('galleries')
          .select('id')
          .eq('name', 'galeria-principal')
          .is('house_id', null)
          .maybeSingle();

        if (gallery) {
          const { data: imgs } = await supabase
            .from('gallery_images')
            .select('url, alt_text')
            .eq('gallery_id', gallery.id)
            .order('display_order', { ascending: true });

          if (imgs && imgs.length > 0) {
            setImages(imgs.map(img => ({ src: img.url, alt: img.alt_text || '' })));
            setLoaded(true);
            return;
          }
        }
      } catch {
        // fall through to static images
      }
      setImages(STATIC_IMAGES);
      setLoaded(true);
    };

    fetchGallery();
  }, []);

  const displayImages = loaded ? images : STATIC_IMAGES;

  // 2 columns on phones, 3 from tablet up
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setCols(mq.matches ? 3 : 2);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Columns drift at different speeds while scrolling (large screens, motion allowed)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const speeds = [-60, 70, -30];
    let raf = 0;
    const apply = () => {
      raf = 0;
      const sec = sectionRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height))); // 0 → 1 while passing
      colRefs.current.forEach((col, i) => {
        if (!col) return;
        col.style.transform = mq.matches ? `translate3d(0, ${((p - 0.5) * speeds[i % speeds.length]).toFixed(1)}px, 0)` : '';
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [cols]);

  const ASPECTS = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/3]', 'aspect-[5/6]'];
  const columns: { img: { src: string; alt: string }; index: number }[][] = Array.from({ length: cols }, () => []);
  displayImages.forEach((img, index) => columns[index % cols].push({ img, index }));

  const total = displayImages.length;
  const go = (dir: number) => setOpen(o => (o === null ? o : (o + dir + total) % total));

  return (
    <section id="gallery" ref={sectionRef} className="overflow-hidden bg-background py-24 md:py-32">
      <div className="container">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end md:gap-10">
          <Reveal className="md:col-span-7">
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.03em] text-abyss">
              {t('Um pouco do que te espera', 'A glimpse of what awaits you', 'Un poco de lo que te espera', 'Un aperçu de ce qui vous attend')}
            </h2>
          </Reveal>
          <Reveal className="flex flex-col items-start gap-5 md:col-span-5" delay={120}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              {t(
                'Ilhas, praias, cachoeiras e Paraty: os cenários do seu roteiro. Toque em uma foto para ampliar.',
                'Islands, beaches, waterfalls and Paraty: the settings of your trip. Tap a photo to enlarge it.',
                'Islas, playas, cascadas y Paraty: los escenarios de tu viaje. Toca una foto para ampliarla.',
                'Îles, plages, cascades et Paraty : les décors de votre séjour. Touchez une photo pour l\'agrandir.'
              )}
            </p>
            <a
              href="https://www.instagram.com/the.best.of.angra/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-abyss/15 px-5 py-2.5 text-[15px] font-semibold text-abyss transition-colors hover:border-abyss hover:bg-abyss hover:text-white"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {t('Mais fotos no @the.best.of.angra', 'More photos on @the.best.of.angra', 'Más fotos en @the.best.of.angra', 'Plus de photos sur @the.best.of.angra')}
            </a>
          </Reveal>
        </div>

        <div className="grid items-start gap-3 md:gap-5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {columns.map((col, c) => (
            <div
              key={c}
              ref={el => (colRefs.current[c] = el)}
              className={cn('flex flex-col gap-3 will-change-transform md:gap-5', c === 1 && 'md:mt-16')}
            >
              {col.map(({ img, index }, k) => (
                <Reveal key={index} delay={(k * cols + c) * 70}>
                  <button
                    type="button"
                    onClick={() => setOpen(index)}
                    className={cn('group relative block w-full overflow-hidden rounded-2xl bg-muted md:rounded-3xl', ASPECTS[index % ASPECTS.length])}
                    aria-label={`${t('Ampliar foto', 'Enlarge photo', 'Ampliar foto', 'Agrandir la photo')} ${index + 1}${img.alt ? `: ${img.alt}` : ''}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-abyss/0 transition-colors duration-500 group-hover:bg-abyss/25" />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/90 text-abyss opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={open !== null} onOpenChange={o => !o && setOpen(null)}>
        <DialogContent
          className="h-[100svh] max-h-none w-screen max-w-none gap-0 border-0 bg-abyss/95 p-0 text-white backdrop-blur-xl sm:rounded-none [&>button:last-child]:hidden"
          onKeyDown={e => {
            if (e.key === 'ArrowRight') go(1);
            if (e.key === 'ArrowLeft') go(-1);
          }}
        >
          <DialogTitle className="sr-only">{t('Galeria de fotos', 'Photo gallery', 'Galería de fotos', 'Galerie photos')}</DialogTitle>
          {open !== null && (
            <div className="relative flex h-full w-full items-center justify-center px-4 py-20 md:px-24">
              <img
                key={open}
                src={displayImages[open].src}
                alt={displayImages[open].alt}
                className="animate-scale-in max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <p className="absolute left-1/2 top-6 -translate-x-1/2 text-sm font-semibold tabular-nums text-white/70">
                {open + 1} / {total}
              </p>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label={t('Fechar', 'Close', 'Cerrar', 'Fermer')}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={t('Foto anterior', 'Previous photo', 'Foto anterior', 'Photo précédente')}
                    className="absolute bottom-6 left-1/2 flex h-12 w-12 -translate-x-[calc(100%+0.5rem)] items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 md:bottom-auto md:left-6 md:top-1/2 md:-translate-x-0 md:-translate-y-1/2"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label={t('Próxima foto', 'Next photo', 'Foto siguiente', 'Photo suivante')}
                    className="absolute bottom-6 right-1/2 flex h-12 w-12 translate-x-[calc(100%+0.5rem)] items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 md:bottom-auto md:right-6 md:top-1/2 md:translate-x-0 md:-translate-y-1/2"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
