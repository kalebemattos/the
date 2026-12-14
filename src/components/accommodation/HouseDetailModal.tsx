import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Check, ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import type { AccommodationData } from '@/data/accommodations';
import { cn } from '@/lib/utils';

interface HouseDetailModalProps {
  house: AccommodationData | null;
  open: boolean;
  onClose: () => void;
}

export function HouseDetailModal({ house, open, onClose }: HouseDetailModalProps) {
  const { language, t } = useLanguage();
  const [images, setImages] = useState<string[]>([]);
  const [loadingImages, setLoadingImages] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!house || !open) return;
    setCurrent(0);

    const fetchImages = async () => {
      setLoadingImages(true);
      try {
        const { data: gallery } = await supabase
          .from('galleries')
          .select('id')
          .eq('house_id', house.id)
          .maybeSingle();

        if (gallery) {
          const { data: galleryImages } = await supabase
            .from('gallery_images')
            .select('url')
            .eq('gallery_id', gallery.id)
            .order('display_order', { ascending: true });
          setImages(galleryImages?.map((img) => img.url) ?? []);
        } else {
          setImages([]);
        }
      } catch {
        setImages([]);
      } finally {
        setLoadingImages(false);
      }
    };

    fetchImages();
  }, [house, open]);

  if (!house) return null;

  const tx = (text: { pt: string; en: string; es: string; fr: string }) => text[language] || text.en;
  const name = tx(house.name);
  const photos = images.length ? images : house.coverImage ? [house.coverImage] : [];
  const go = (dir: number) => setCurrent(c => (c + dir + photos.length) % photos.length);

  const book = () => {
    window.dispatchEvent(new CustomEvent('preselect-house', { detail: house.id }));
    onClose();
    setTimeout(() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' }), 300);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-5xl gap-0 overflow-y-auto overflow-x-hidden rounded-2xl p-0 md:overflow-hidden [&>button:last-child]:rounded-full [&>button:last-child]:bg-white/90 [&>button:last-child]:p-1.5 [&>button:last-child]:text-abyss [&>button:last-child]:opacity-100 [&>button:last-child]:shadow-md"
        onKeyDown={(e) => {
          if (photos.length < 2) return;
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        <div className="grid min-w-0 md:grid-cols-[1.25fr_1fr]">
          {/* Gallery */}
          <div className="relative min-w-0 bg-abyss md:h-[min(86vh,640px)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:h-full">
              {loadingImages ? (
                <div className="absolute inset-0 animate-pulse bg-white/5" />
              ) : photos.length ? (
                photos.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${name}, ${t('foto', 'photo', 'foto', 'photo')} ${i + 1}`}
                    className={cn(
                      'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
                      i === current ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                ))
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-abyss to-primary text-white/60">
                  <Home className="h-12 w-12" aria-hidden="true" />
                  <p className="text-sm">{t('Fotos em breve', 'Photos coming soon', 'Fotos pronto', 'Photos bientôt')}</p>
                </div>
              )}

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={t('Foto anterior', 'Previous photo', 'Foto anterior', 'Photo précédente')}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-abyss shadow-lg transition hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label={t('Próxima foto', 'Next photo', 'Foto siguiente', 'Photo suivante')}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-abyss shadow-lg transition hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 rounded-full bg-abyss/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                    {current + 1} / {photos.length}
                  </span>
                </>
              )}
            </div>

            {photos.length > 1 && (
              <div className="no-scrollbar flex gap-2 overflow-x-auto p-3 md:absolute md:inset-x-0 md:bottom-0 md:bg-gradient-to-t md:from-abyss/80 md:to-transparent md:pt-10">
                {photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={`${t('Ver foto', 'Show photo', 'Ver foto', 'Voir la photo')} ${i + 1}`}
                    aria-current={i === current}
                    className={cn(
                      'h-14 w-20 shrink-0 overflow-hidden rounded-lg ring-2 transition',
                      i === current ? 'ring-secondary' : 'opacity-60 ring-transparent hover:opacity-100'
                    )}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex min-w-0 flex-col md:h-[min(86vh,640px)]">
            <div className="flex-1 space-y-7 p-6 md:overflow-y-auto md:p-8">
              <div>
                {house.highlight && (
                  <span className="mb-4 inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    {tx(house.highlight)}
                  </span>
                )}
                <DialogTitle className="font-display text-4xl font-extrabold leading-none tracking-[-0.03em] text-abyss">
                  {name}
                </DialogTitle>
                <DialogDescription className="mt-2 text-lg text-primary">
                  {tx(house.tagline)}
                </DialogDescription>
              </div>

              <p className="leading-relaxed text-muted-foreground">{tx(house.description)}</p>

              <div className="border-l-2 border-accent pl-4">
                <p className="text-sm font-semibold text-abyss">{t('Ideal para', 'Ideal for', 'Ideal para', 'Idéal pour')}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{tx(house.idealFor)}</p>
              </div>

              <div>
                <h4 className="mb-3 font-display text-lg font-bold text-abyss">
                  {t('Comodidades', 'Amenities', 'Comodidades', 'Équipements')}
                </h4>
                <ul className="grid gap-2.5">
                  {house.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[15px] leading-snug text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {tx(feature)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sticky bottom-0 border-t bg-background p-5 md:static md:px-8">
              <button type="button" onClick={book} className="btn-sun w-full">
                {t(`Reservar a ${name}`, `Book ${name}`, `Reservar la ${name}`, `Réserver la ${name}`)}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
