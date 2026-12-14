import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Fish, Mountain, Waves, Wind, Plus } from 'lucide-react';
import { Reveal } from './Reveal';
import { cn } from '@/lib/utils';

const TONES = [
  'bg-[linear-gradient(160deg,hsl(202_88%_32%),hsl(202_80%_14%))]',
  'bg-[linear-gradient(160deg,hsl(202_60%_24%),hsl(202_80%_10%))]',
  'bg-[linear-gradient(160deg,hsl(175_70%_34%),hsl(190_80%_16%))]',
  'bg-[linear-gradient(160deg,hsl(195_75%_40%),hsl(202_85%_22%))]',
];
const CYCLE_MS = 6000;

export function Extras() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Auto-rotation only on large screens: on phones the accordion would change height while people read
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(min-width: 1024px)').matches)
  );

  const extras = [
    {
      id: 'diving',
      icon: Fish,
      fromPrice: 400,
      titlePt: 'Mergulho Subaquático',
      titleEn: 'Scuba Diving',
      titleEs: 'Buceo Submarino',
      titleFr: 'Plongée Sous-Marine',
      descPt: 'Explore o fundo do mar de Angra dos Reis com equipamento profissional e instrutor certificado. Vida marinha exuberante e águas cristalinas.',
      descEn: 'Explore the seabed of Angra dos Reis with professional equipment and certified instructor. Exuberant marine life and crystal clear waters.',
      descEs: 'Explora el fondo del mar de Angra dos Reis con equipo profesional e instructor certificado. Vida marina exuberante y aguas cristalinas.',
      descFr: 'Explorez les fonds marins d\'Angra dos Reis avec équipement professionnel et instructeur certifié. Vie marine exubérante et eaux cristallines.',
    },
    {
      id: 'rio',
      icon: Mountain,
      fromPrice: 350,
      titlePt: 'Cristo Redentor e Pão de Açúcar',
      titleEn: 'Christ the Redeemer & Sugarloaf',
      titleEs: 'Cristo Redentor y Pan de Azúcar',
      titleFr: 'Christ Rédempteur et Pain de Sucre',
      descPt: 'Passeio completo pelos cartões-postais do Rio de Janeiro. Vista panorâmica da cidade maravilhosa dos pontos turísticos mais famosos do mundo.',
      descEn: 'Complete tour of Rio de Janeiro\'s postcards. Panoramic view of the marvelous city from the world\'s most famous tourist attractions.',
      descEs: 'Tour completo por las postales de Río de Janeiro. Vista panorámica de la ciudad maravillosa desde las atracciones turísticas más famosas del mundo.',
      descFr: 'Visite complète des cartes postales de Rio de Janeiro. Vue panoramique de la ville merveilleuse depuis les attractions touristiques les plus célèbres du monde.',
    },
    {
      id: 'aquarium',
      icon: Waves,
      fromPrice: 350,
      titlePt: 'AquaRio / BioParque do Rio',
      titleEn: 'AquaRio / Rio BioParque',
      titleEs: 'AquaRio / BioParque de Río',
      titleFr: 'AquaRio / BioParque de Rio',
      descPt: 'Visite o maior aquário marinho da América do Sul ou o incrível BioParque. Experiências educativas e encantadoras com a fauna brasileira.',
      descEn: 'Visit the largest marine aquarium in South America or the incredible BioParque. Educational and charming experiences with Brazilian fauna.',
      descEs: 'Visita el acuario marino más grande de América del Sur o el increíble BioParque. Experiencias educativas y encantadoras con la fauna brasileña.',
      descFr: 'Visitez le plus grand aquarium marin d\'Amérique du Sud ou l\'incroyable BioParque. Expériences éducatives et charmantes avec la faune brésilienne.',
    },
    {
      id: 'paragliding',
      icon: Wind,
      fromPrice: 350,
      titlePt: 'Voo Duplo de Parapente',
      titleEn: 'Tandem Paragliding Flight',
      titleEs: 'Vuelo Tándem de Parapente',
      titleFr: 'Vol en Parapente Biplace',
      descPt: 'Voe sobre as praias e ilhas de Angra dos Reis. Aventura radical com vista aérea inesquecível, acompanhado de instrutor experiente.',
      descEn: 'Fly over the beaches and islands of Angra dos Reis. Radical adventure with unforgettable aerial view, accompanied by an experienced instructor.',
      descEs: 'Vuela sobre las playas e islas de Angra dos Reis. Aventura radical con vista aérea inolvidable, acompañado de instructor experimentado.',
      descFr: 'Survolez les plages et les îles d\'Angra dos Reis. Aventure radicale avec une vue aérienne inoubliable, accompagné d\'un instructeur expérimenté.',
    },
  ];

  // Rotate through the experiences until the visitor takes over
  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setTimeout(() => setActive(a => (a + 1) % extras.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, reduceMotion, extras.length]);

  const addToPackage = (id: string) => {
    window.dispatchEvent(new CustomEvent('preselect-extra', { detail: id }));
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="extras" className="bg-background py-24 md:py-32">
      <div className="container">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end md:gap-10">
          <Reveal className="md:col-span-7">
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.03em] text-abyss">
              {t('Quer ir além? Escolha seus opcionais', 'Want more? Pick your extras', '¿Quieres más? Elige tus opcionales', 'Envie de plus ? Choisissez vos options')}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5" delay={120}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              {t(
                'Experiências que você pode somar ao pacote na hora de reservar. O preço depende de quantas pessoas vão participar.',
                'Experiences you can add to your package when booking. The price depends on how many people take part.',
                'Experiencias que puedes sumar al paquete al reservar. El precio depende de cuántas personas participen.',
                'Des expériences à ajouter à votre forfait lors de la réservation. Le prix dépend du nombre de participants.'
              )}
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div
            className="flex flex-col gap-3 lg:h-[32rem] lg:flex-row"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
          >
            {extras.map((extra, i) => {
              const Icon = extra.icon;
              const isActive = i === active;
              const title = t(extra.titlePt, extra.titleEn, extra.titleEs, extra.titleFr);
              return (
                <div
                  key={extra.id}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    'relative overflow-hidden rounded-3xl text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                    TONES[i % TONES.length],
                    isActive ? 'lg:flex-[3.2]' : 'lg:flex-1'
                  )}
                >
                  {/* Oversized icon as backdrop */}
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute -bottom-10 -right-10 h-72 w-72 text-white transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
                      isActive ? 'rotate-0 opacity-[0.12]' : '-rotate-12 opacity-[0.06]'
                    )}
                  />

                  <div className="relative flex h-full flex-col p-6 md:p-8">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={isActive}
                      aria-controls={`extra-${extra.id}`}
                      className="flex items-center gap-4 text-left lg:flex-col lg:items-start lg:gap-0"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xl font-extrabold leading-tight tracking-[-0.01em] lg:hidden">{title}</span>
                    </button>

                    {/* Title sits at the bottom of every desktop panel */}
                    <div className="mt-auto hidden lg:block">
                      <h3
                        className={cn(
                          'font-display font-extrabold leading-[1.05] tracking-[-0.02em] transition-[font-size] duration-700',
                          isActive ? 'text-4xl' : 'text-xl'
                        )}
                      >
                        {title}
                      </h3>
                    </div>

                    <div
                      id={`extra-${extra.id}`}
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                        isActive ? 'grid-rows-[1fr] opacity-100 delay-150' : 'grid-rows-[0fr] opacity-0'
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-5 lg:max-w-md">
                          <p className="text-[16px] leading-relaxed text-white/80">
                            {t(extra.descPt, extra.descEn, extra.descEs, extra.descFr)}
                          </p>
                          <div className="mt-6 flex flex-wrap items-center gap-4">
                            <button
                              type="button"
                              onClick={() => addToPackage(extra.id)}
                              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-abyss transition-transform duration-300 hover:-translate-y-0.5"
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                              {t('Adicionar ao meu pacote', 'Add to my package', 'Añadir a mi paquete', 'Ajouter à mon forfait')}
                            </button>
                            <p className="text-sm text-white/70">
                              {t('a partir de', 'from', 'desde', 'à partir de')}{' '}
                              <span className="font-display text-lg font-extrabold text-white">€{extra.fromPrice}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Auto-advance timer */}
                  {isActive && !reduceMotion && (
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
                      <span
                        key={`${active}-${paused}`}
                        className="block h-full origin-left bg-secondary"
                        style={{
                          animation: `extraTimer ${CYCLE_MS}ms linear forwards`,
                          animationPlayState: paused ? 'paused' : 'running',
                        }}
                      />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
