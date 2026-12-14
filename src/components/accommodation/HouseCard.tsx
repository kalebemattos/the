import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, Check, Home, Waves, Sparkles } from 'lucide-react';
import type { AccommodationData } from '@/data/accommodations';

interface HouseCardProps {
  house: AccommodationData;
  onViewDetails: (house: AccommodationData) => void;
}

export function HouseCard({ house, onViewDetails }: HouseCardProps) {
  const { language, t } = useLanguage();
  const tx = (text: { pt: string; en: string; es: string; fr: string }) => text[language] || text.en;

  const HighlightIcon = house.id === 'casa-101' ? Sparkles : house.id === 'casa-102' ? Waves : Home;
  const name = tx(house.name);

  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={() => onViewDetails(house)}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-abyss text-left"
        aria-label={t(`Ver fotos e detalhes da ${name}`, `See photos and details of ${name}`, `Ver fotos y detalles de la ${name}`, `Voir les photos et détails de la ${name}`)}
      >
        {house.coverImage ? (
          <img
            src={house.coverImage}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-abyss to-primary">
            <HighlightIcon className="h-14 w-14 text-white/25" aria-hidden="true" />
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/20 to-transparent transition-opacity duration-500 group-hover:opacity-90"
        />

        {house.highlight && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
            <HighlightIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {tx(house.highlight)}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <h3 className="font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.02em] text-white">
            {name}
          </h3>
          <p className="mt-2 text-[15px] leading-snug text-white/80">{tx(house.tagline)}</p>
        </div>
      </button>

      <ul className="mt-5 space-y-2.5">
        {house.features.slice(0, 3).map((feature, i) => (
          <li key={i} className="flex items-start gap-2.5 text-[15px] leading-snug text-muted-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {tx(feature)}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onViewDetails(house)}
        className="group/link mt-5 inline-flex items-center gap-2 self-start text-[15px] font-semibold text-primary"
      >
        {t('Ver fotos e detalhes', 'See photos and details', 'Ver fotos y detalles', 'Voir photos et détails')}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden="true" />
      </button>
    </article>
  );
}
