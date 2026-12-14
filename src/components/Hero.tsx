import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import logo from '@/assets/logo-web.png';
import { LanguageToggle } from './LanguageToggle';

export function Hero() {
  const { t } = useLanguage();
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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background video — Ilhas Botinas loop */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${poster})` }}>
        {playVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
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
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Logo - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <img
          src={logo}
          alt="The Best of Angra"
          className="h-14 w-auto"
          style={{ mixBlendMode: 'screen' }}
        />
      </div>

      {/* Language Toggle - Top Right */}
      <div className="absolute top-6 right-6 z-20">
        <LanguageToggle />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-center mb-6">
            <h1 className="hero-title">
              THE BEST OF ANGRA
            </h1>
          </div>
          
          <p className="hero-subtitle text-xl md:text-2xl mb-4 max-w-3xl mx-auto">
            {t(
              'Experiência de 10 dias no paraíso brasileiro',
              '10-Day Experience in the Brazilian Paradise',
              'Experiencia de 10 días en el paraíso brasileño',
              'Expérience de 10 jours au paradis brésilien'
            )}
          </p>
          
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto italic">
            {t(
              '"Entre ilhas e montanhas, Angra dos Reis é o cenário perfeito para viver dias inesquecíveis."',
              '"Between islands and mountains, Angra dos Reis is the perfect setting for unforgettable days."',
              '"Entre islas y montañas, Angra dos Reis es el escenario perfecto para vivir días inolvidables."',
              '"Entre îles et montagnes, Angra dos Reis est le cadre parfait pour vivre des jours inoubliables."'
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection('itinerary')}
              size="lg"
              className="bg-primary hover:bg-primary-glow text-white px-8 py-6 text-lg shadow-elegant transition-all hover:scale-105"
            >
              {t('Ver Roteiro Completo', 'View Full Itinerary', 'Ver Itinerario Completo', 'Voir l\'Itinéraire Complet')} →
            </Button>
            <Button
              onClick={() => scrollToSection('packages')}
              size="lg"
              className="bg-primary hover:bg-primary/80 active:scale-95 text-white border-2 border-primary px-8 py-6 text-lg transition-all hover:scale-105 shadow-lg"
            >
              {t('Reservar Agora', 'Book Now', 'Reservar Ahora', 'Réserver Maintenant')}
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </div>
    </section>
  );
}
