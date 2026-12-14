import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function Hero() {
  const { t, language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Vertical video on phones / portrait screens, landscape crop on desktop
  const [isPortrait] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-aspect-ratio: 1/1)').matches
  );
  const variant = isPortrait ? 'mobile' : 'desktop';
  const poster = `/videos/hero-botinas-${variant}.jpg`;

  // No video for "reduce motion" or data-saver users: they keep the still image
  const [playVideo] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    return !reduceMotion && !saveData;
  });

  useEffect(() => {
    // Some mobile browsers ignore autoplay until play() is called explicitly
    videoRef.current?.play().catch(() => {});
  }, []);

  const headline = t(
    'Dez dias no melhor de Angra dos Reis',
    'Ten days in the best of Angra dos Reis',
    'Diez días en lo mejor de Angra dos Reis',
    "Dix jours au meilleur d'Angra dos Reis"
  );
  const words = headline.split(' ');
  const afterHeadline = 200 + words.length * 70;

  return (
    <section id="top" className="relative isolate h-[100svh] min-h-[640px] w-full overflow-hidden bg-abyss text-white">
      {/* Background video — Ilhas Botinas loop */}
      <div className="hero-media absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `url(${poster})` }}>
        {playVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={`/videos/hero-botinas-${variant}.mp4`}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Scrims: darker where the text sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, hsl(202 80% 10% / 0.55) 0%, hsl(202 80% 10% / 0) 22%), ' +
            'linear-gradient(0deg, hsl(202 80% 10% / 0.85) 0%, hsl(202 80% 10% / 0.25) 45%, hsl(202 80% 10% / 0) 70%), ' +
            'linear-gradient(90deg, hsl(202 80% 10% / 0.55) 0%, hsl(202 80% 10% / 0) 60%)',
        }}
      />

      <div className="container flex h-full flex-col justify-end pb-24 md:pb-28">
        <div className="max-w-[46rem]">
          <h1
            key={language}
            className="font-display text-[clamp(2.6rem,6.4vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]"
          >
            {words.map((word, i) => (
              <span key={i} className="word-mask mr-[0.22em] last:mr-0">
                <span className="word-up" style={{ animationDelay: `${200 + i * 70}ms` }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl"
            style={{ animationDelay: `${afterHeadline + 100}ms` }}
          >
            {t(
              'Casa exclusiva, motorista particular e dois passeios de lancha privativa entre as ilhas. Nós organizamos tudo, você só aproveita.',
              'A private house, your own driver and two private boat tours around the islands. We arrange everything, you just enjoy it.',
              'Casa exclusiva, chofer particular y dos paseos en lancha privada entre las islas. Nosotros organizamos todo, tú solo disfrutas.',
              'Maison privée, chauffeur particulier et deux sorties en bateau privé entre les îles. Nous organisons tout, vous profitez.'
            )}
          </p>

          <div
            className="hero-in mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: `${afterHeadline + 250}ms` }}
          >
            <a href="#packages" className="btn-sun">
              {t('Montar meu pacote', 'Build my package', 'Armar mi paquete', 'Créer mon forfait')}
            </a>
            <a href="#itinerary" className="btn-ghost-light">
              {t('Ver o roteiro de 10 dias', 'See the 10-day itinerary', 'Ver el itinerario de 10 días', "Voir l'itinéraire de 10 jours")}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom row: what the video shows + scroll cue */}
      <div
        className="hero-in absolute inset-x-0 bottom-0"
        style={{ animationDelay: `${afterHeadline + 500}ms` }}
      >
        <div className="container relative flex items-center justify-between pb-6 text-sm text-white/70">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
            {t('Ilhas Botinas, Angra dos Reis', 'Botinas Islands, Angra dos Reis', 'Islas Botinas, Angra dos Reis', 'Îles Botinas, Angra dos Reis')}
          </p>
          <a href="#accommodation" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 transition-colors hover:text-white md:flex">
            {t('Conheça as casas', 'Discover the houses', 'Conoce las casas', 'Découvrez les maisons')}
            <span className="relative block h-10 w-px overflow-hidden bg-white/20" aria-hidden="true">
              <span className="scroll-cue-line absolute inset-0 bg-white" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
