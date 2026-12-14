import { useLanguage } from '@/contexts/LanguageContext';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Calendar, Anchor, Droplets, Umbrella, Castle, Church, Palmtree, ShoppingBag, Sunset, Heart } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import day1 from '@/assets/day1-accommodation.jpg';
import day2 from '@/assets/day2-boat-tour.jpg';
import day3 from '@/assets/day3-waterfall.jpg';
import day4 from '@/assets/day4-beach.jpg';
import day5 from '@/assets/day5-paraty.jpg';
import day6 from '@/assets/day6-monuments.jpg';
import day7 from '@/assets/day7-relaxation.jpg';
import day8 from '@/assets/day8-culture.jpg';
import day9 from '@/assets/day9-sunset-boat.jpg';
import day10 from '@/assets/day10-farewell.jpg';

const STATIC_IMAGES = [day1, day2, day3, day4, day5, day6, day7, day8, day9, day10];

export function Itinerary() {
  const { t } = useLanguage();
  const [dayImages, setDayImages] = useState<(string | null)[]>(Array(10).fill(null));

  useEffect(() => {
    const fetchImages = async () => {
      const { data: galleries } = await supabase
        .from('galleries')
        .select('id, name')
        .like('name', 'roteiro-dia-%')
        .order('display_order', { ascending: true });

      if (!galleries?.length) return;

      const images: (string | null)[] = Array(10).fill(null);

      await Promise.all(
        galleries.map(async (gallery) => {
          const dayNum = parseInt(gallery.name.replace('roteiro-dia-', ''), 10);
          if (isNaN(dayNum) || dayNum < 1 || dayNum > 10) return;

          const { data: imgs } = await supabase
            .from('gallery_images')
            .select('url')
            .eq('gallery_id', gallery.id)
            .order('display_order', { ascending: true })
            .limit(1);

          if (imgs?.[0]?.url) {
            images[dayNum - 1] = imgs[0].url;
          }
        })
      );

      setDayImages(images);
    };

    fetchImages();
  }, []);

  const days = [
    {
      icon: Calendar,
      image: day1,
      titlePt: 'Chegada & Acomodação',
      titleEn: 'Check-in & Rest',
      titleEs: 'Llegada y Acomodación',
      titleFr: 'Arrivée & Installation',
      descPt: 'Chegada a Angra dos Reis, check-in na casa e tempo para descanso e adaptação.',
      descEn: 'Arrival in Angra dos Reis, house check-in, and time for rest and adaptation.',
      descEs: 'Llegada a Angra dos Reis, check-in en la casa y tiempo para descanso y adaptación.',
      descFr: 'Arrivée à Angra dos Reis, installation dans la maison et temps de repos et d\'adaptation.',
    },
    {
      icon: Anchor,
      image: day2,
      titlePt: 'Passeio de Lancha - Ilhas Paradisíacas',
      titleEn: 'Private Boat Tour - Paradise Islands',
      titleEs: 'Paseo en Lancha - Islas Paradisíacas',
      titleFr: 'Excursion en Bateau - Îles Paradisiaques',
      descPt: 'Explore as ilhas mais famosas de Angra dos Reis com lancha privativa. Águas cristalinas, praias desertas e cenários de tirar o fôlego.',
      descEn: 'Explore the most famous islands of Angra dos Reis with a private speedboat. Crystal clear waters, deserted beaches, and breathtaking scenery.',
      descEs: 'Explora las islas más famosas de Angra dos Reis con lancha privada. Aguas cristalinas, playas desiertas y paisajes impresionantes.',
      descFr: 'Explorez les îles les plus célèbres d\'Angra dos Reis en bateau privé. Eaux cristallines, plages désertes et paysages à couper le souffle.',
    },
    {
      icon: Droplets,
      image: day3,
      titlePt: 'Cachoeira & Natureza',
      titleEn: 'Waterfalls & Nature',
      titleEs: 'Cascada y Naturaleza',
      titleFr: 'Cascades & Nature',
      descPt: 'Conexão com a natureza em cachoeiras deslumbrantes cercadas pela Mata Atlântica. Banhos refrescantes e trilhas ecológicas.',
      descEn: 'Connection with nature at stunning waterfalls surrounded by the Atlantic Forest. Refreshing baths and ecological trails.',
      descEs: 'Conexión con la naturaleza en cascadas impresionantes rodeadas por la Mata Atlántica. Baños refrescantes y senderos ecológicos.',
      descFr: 'Connexion avec la nature dans des cascades magnifiques entourées par la forêt atlantique. Baignades rafraîchissantes et sentiers écologiques.',
    },
    {
      icon: Umbrella,
      image: day4,
      titlePt: 'Dia de Praia',
      titleEn: 'Beach Day',
      titleEs: 'Día de Playa',
      titleFr: 'Journée Plage',
      descPt: 'Relaxe nas praias mais bonitas da região. Areia branca, águas calmas e todo o conforto para um dia perfeito à beira-mar.',
      descEn: 'Relax on the most beautiful beaches in the region. White sand, calm waters, and all the comfort for a perfect day by the sea.',
      descEs: 'Relájate en las playas más hermosas de la región. Arena blanca, aguas tranquilas y toda la comodidad para un día perfecto junto al mar.',
      descFr: 'Détendez-vous sur les plus belles plages de la région. Sable blanc, eaux calmes et tout le confort pour une journée parfaite au bord de la mer.',
    },
    {
      icon: Castle,
      image: day5,
      titlePt: 'Passeio em Paraty',
      titleEn: 'Paraty Historical Tour',
      titleEs: 'Paseo en Paraty',
      titleFr: 'Visite Historique de Paraty',
      descPt: 'Visite a charmosa cidade histórica de Paraty. Arquitetura colonial, ruas de pedra e cultura rica em cada esquina.',
      descEn: 'Visit the charming historical town of Paraty. Colonial architecture, cobblestone streets, and rich culture on every corner.',
      descEs: 'Visita el encantador pueblo histórico de Paraty. Arquitectura colonial, calles empedradas y cultura rica en cada esquina.',
      descFr: 'Visitez la charmante ville historique de Paraty. Architecture coloniale, rues pavées et culture riche à chaque coin.',
    },
    {
      icon: Church,
      image: day6,
      titlePt: 'Monumentos & Cultura',
      titleEn: 'Monuments & Culture',
      titleEs: 'Monumentos y Cultura',
      titleFr: 'Monuments & Culture',
      descPt: 'Visite locais históricos e monumentos que contam a rica história da região. Igrejas coloniais e patrimônios culturais.',
      descEn: 'Visit historical sites and monuments that tell the rich history of the region. Colonial churches and cultural heritage.',
      descEs: 'Visita sitios históricos y monumentos que cuentan la rica historia de la región. Iglesias coloniales y patrimonio cultural.',
      descFr: 'Visitez des sites historiques et monuments qui racontent la riche histoire de la région. Églises coloniales et patrimoine culturel.',
    },
    {
      icon: Palmtree,
      image: day7,
      titlePt: 'Praia & Relax - Águas Quentes',
      titleEn: 'Beach & Relaxation - Warm Waters',
      titleEs: 'Playa y Relax - Aguas Cálidas',
      titleFr: 'Plage & Détente - Eaux Chaudes',
      descPt: 'Dia livre para curtir praias de águas quentes e relaxar em cenários paradisíacos. Descanso total e renovação de energias.',
      descEn: 'Free day to enjoy warm water beaches and relax in paradisiacal settings. Total rest and energy renewal.',
      descEs: 'Día libre para disfrutar de playas de aguas cálidas y relajarse en escenarios paradisíacos. Descanso total y renovación de energías.',
      descFr: 'Journée libre pour profiter des plages aux eaux chaudes et se détendre dans des décors paradisiaques. Repos total et renouvellement d\'énergie.',
    },
    {
      icon: ShoppingBag,
      image: day8,
      titlePt: 'Passeios Culturais',
      titleEn: 'Cultural Tours',
      titleEs: 'Paseos Culturales',
      titleFr: 'Visites Culturelles',
      descPt: 'Imersão cultural com visitas a mercados locais, artesanato regional e experiências autênticas com a cultura brasileira.',
      descEn: 'Cultural immersion with visits to local markets, regional handicrafts, and authentic experiences with Brazilian culture.',
      descEs: 'Inmersión cultural con visitas a mercados locales, artesanía regional y experiencias auténticas con la cultura brasileña.',
      descFr: 'Immersion culturelle avec visites de marchés locaux, artisanat régional et expériences authentiques de la culture brésilienne.',
    },
    {
      icon: Sunset,
      image: day9,
      titlePt: 'Passeio de Lancha 2 - Pôr do Sol',
      titleEn: 'Sunset Boat Tour',
      titleEs: 'Paseo en Lancha 2 - Atardecer',
      titleFr: 'Excursion en Bateau 2 - Coucher de Soleil',
      descPt: 'Segundo passeio de lancha para apreciar o espetacular pôr do sol entre as ilhas. Momento mágico e inesquecível.',
      descEn: 'Second boat tour to enjoy the spectacular sunset among the islands. Magical and unforgettable moment.',
      descEs: 'Segundo paseo en lancha para apreciar la espectacular puesta de sol entre las islas. Momento mágico e inolvidable.',
      descFr: 'Deuxième excursion en bateau pour admirer le spectaculaire coucher de soleil entre les îles. Moment magique et inoubliable.',
    },
    {
      icon: Heart,
      image: day10,
      titlePt: 'Dia Livre & Despedida',
      titleEn: 'Free Day & Farewell',
      titleEs: 'Día Libre y Despedida',
      titleFr: 'Journée Libre & Adieux',
      descPt: 'Último dia para aproveitar livremente, fazer compras de lembranças e se despedir do paraíso. Check-out com coração cheio de memórias.',
      descEn: 'Last day to enjoy freely, shop for souvenirs, and say goodbye to paradise. Check-out with a heart full of memories.',
      descEs: 'Último día para disfrutar libremente, comprar recuerdos y despedirse del paraíso. Check-out con el corazón lleno de memorias.',
      descFr: 'Dernier jour pour profiter librement, acheter des souvenirs et dire au revoir au paradis. Check-out avec le cœur rempli de souvenirs.',
    },
  ];

  const imageFor = (i: number) => dayImages[i] ?? STATIC_IMAGES[i];
  const dayLabel = (i: number) => t(`Dia ${i + 1}`, `Day ${i + 1}`, `Día ${i + 1}`, `Jour ${i + 1}`);

  return <ItineraryGallery days={days} imageFor={imageFor} dayLabel={dayLabel} />;
}

// ─── Horizontal gallery ─────────────────────────────────────────────────────

type Day = {
  icon: React.ComponentType<{ className?: string }>;
  titlePt: string; titleEn: string; titleEs: string; titleFr: string;
  descPt: string; descEn: string; descEs: string; descFr: string;
};

function ItineraryGallery({
  days, imageFor, dayLabel,
}: { days: Day[]; imageFor: (i: number) => string; dayLabel: (i: number) => string }) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const distRef = useRef(0);

  const [pinned, setPinned] = useState(false);
  const [sectionHeight, setSectionHeight] = useState<number>();
  const [active, setActive] = useState(0);

  // Pinned, scroll-driven gallery on large screens (unless the visitor asked for less motion)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // How far the track has to travel sideways
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      if (pinned) {
        distRef.current = Math.max(0, track.scrollWidth - window.innerWidth);
        setSectionHeight(distRef.current + window.innerHeight);
      } else {
        distRef.current = Math.max(0, track.scrollWidth - track.clientWidth);
        setSectionHeight(undefined);
        track.style.transform = '';
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [pinned]);

  // Anchors: the focus point slides from the first card's centre to the last one's
  const anchors = useCallback(() => {
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
    const first = cards[0], last = cards[cards.length - 1];
    if (!first || !last) return null;
    const L = first.offsetLeft + first.offsetWidth / 2;
    const R = last.offsetLeft + last.offsetWidth / 2 - distRef.current;
    return { L, R, cards };
  }, []);

  // Scroll → track position, card focus and parallax (written straight to the DOM)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;

    const apply = () => {
      raf = 0;
      const d = distRef.current;
      let p = 0;
      if (pinned) {
        const top = sectionRef.current!.getBoundingClientRect().top;
        p = d > 0 ? Math.min(1, Math.max(0, -top / d)) : 0;
        track.style.transform = `translate3d(${-p * d}px,0,0)`;
      } else {
        p = d > 0 ? track.scrollLeft / d : 0;
      }
      const shift = p * d;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;

      const a = anchors();
      if (!a) return;
      const ref = a.L + (a.R - a.L) * p;
      const vw = window.innerWidth;
      let best = 0, bestDist = Infinity;
      a.cards.forEach((card, i) => {
        const center = card.offsetLeft + card.offsetWidth / 2 - shift;
        const off = (center - ref) / vw;
        card.style.setProperty('--off', off.toFixed(4));
        card.style.setProperty('--dist', Math.min(Math.abs(off) * 1.6, 1).toFixed(4));
        if (Math.abs(center - ref) < bestDist) { bestDist = Math.abs(center - ref); best = i; }
      });
      setActive(prev => (prev === best ? prev : best));
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pinned, anchors, sectionHeight]);

  // Jump to a given day
  const goTo = (i: number) => {
    const a = anchors();
    if (!a) return;
    const card = a.cards[i];
    const d = distRef.current;
    const c = card.offsetLeft + card.offsetWidth / 2;
    const p = Math.min(1, Math.max(0, (c - a.L) / (d + a.R - a.L || 1)));
    if (pinned) {
      const top = sectionRef.current!.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + p * d, behavior: 'smooth' });
    } else {
      trackRef.current?.scrollTo({ left: p * d, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="itinerary"
      ref={sectionRef}
      className="relative bg-abyss text-white"
      style={{ height: pinned && sectionHeight ? `${sectionHeight}px` : undefined }}
    >
      <div className={cn('flex flex-col overflow-hidden', pinned ? 'sticky top-0 h-screen justify-center pb-6 pt-24' : 'py-24')}>
        {/* Header */}
        <div className="container mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-[1] tracking-[-0.03em]">
              {t('Seu roteiro, dia a dia', 'Your trip, day by day', 'Tu viaje, día a día', 'Votre séjour, jour après jour')}
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/70">
              {t(
                'Ilhas, cachoeiras, Paraty e dias livres na praia. Um ritmo pensado para aproveitar sem pressa.',
                'Islands, waterfalls, Paraty and free beach days. A pace designed to enjoy it all without rushing.',
                'Islas, cascadas, Paraty y días libres en la playa. Un ritmo pensado para disfrutar sin prisa.',
                'Îles, cascades, Paraty et journées libres à la plage. Un rythme pensé pour profiter sans se presser.'
              )}
            </p>
          </div>
          <p className="hidden items-baseline gap-2 font-display font-extrabold tabular-nums md:flex" aria-live="polite">
            <span key={active} className="animate-fade-in-up text-6xl leading-none text-secondary">
              {String(active + 1).padStart(2, '0')}
            </span>
            <span className="text-xl text-white/40">/ {days.length}</span>
          </p>
        </div>

        {/* Track */}
        <div
          ref={trackRef}
          className={cn(
            'flex gap-5 will-change-transform lg:gap-7',
            pinned
              ? 'w-max'
              : 'no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-5 md:scroll-px-8'
          )}
          style={{ paddingInline: 'max(1.25rem, calc((100vw - 1400px) / 2 + 2.5rem))' }}
        >
          {days.map((day, i) => {
            const Icon = day.icon;
            return (
              <article
                key={i}
                ref={el => (cardRefs.current[i] = el)}
                className="group relative h-[min(62vh,36rem)] w-[80vw] shrink-0 snap-center overflow-hidden rounded-3xl bg-white/5 sm:w-[60vw] lg:w-[min(30rem,34vw)]"
                style={{
                  transform: 'scale(calc(1 - var(--dist, 0) * 0.07))',
                  opacity: 'calc(1 - var(--dist, 0) * 0.45)',
                }}
              >
                <img
                  src={imageFor(i)}
                  alt=""
                  loading={i < 3 ? 'eager' : 'lazy'}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ transform: 'translate3d(calc(var(--off, 0) * -14%), 0, 0) scale(1.28)' }}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/30 to-transparent" />

                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold backdrop-blur-md">
                  <Icon className="h-4 w-4 text-secondary" aria-hidden="true" />
                  {dayLabel(i)}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <h3 className="font-display text-[1.65rem] font-extrabold leading-[1.05] tracking-[-0.02em] md:text-3xl">
                    {t(day.titlePt, day.titleEn, day.titleEs, day.titleFr)}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-white/75">
                    {t(day.descPt, day.descEn, day.descEs, day.descFr)}
                  </p>
                </div>
              </article>
            );
          })}

          {/* Closing card */}
          <div className="flex h-[min(62vh,36rem)] w-[80vw] shrink-0 snap-center flex-col justify-end rounded-3xl bg-secondary p-7 text-abyss sm:w-[60vw] lg:w-[min(26rem,30vw)] md:p-9">
            <p className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] md:text-4xl">
              {t(
                'Hospedagem, motorista e passeios de lancha já estão incluídos.',
                'Accommodation, driver and boat tours are already included.',
                'Alojamiento, chofer y paseos en lancha ya están incluidos.',
                'Hébergement, chauffeur et sorties en bateau sont déjà inclus.'
              )}
            </p>
            <a
              href="#packages"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-abyss px-7 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              {t('Ver pacotes e valores', 'See packages and prices', 'Ver paquetes y precios', 'Voir forfaits et tarifs')}
            </a>
          </div>
        </div>

        {/* Progress + day picker */}
        <div className="container mt-8 lg:mt-10">
          <div className="relative h-px w-full bg-white/15">
            <span ref={progressRef} className="absolute inset-0 origin-left bg-secondary" style={{ transform: 'scaleX(0)' }} />
          </div>
          <ol className="mt-4 flex justify-between gap-1">
            {days.map((day, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${dayLabel(i)}: ${t(day.titlePt, day.titleEn, day.titleEs, day.titleFr)}`}
                  aria-current={i === active ? 'step' : undefined}
                  className={cn(
                    'rounded-full px-2 py-1 text-sm font-semibold tabular-nums transition-colors duration-300',
                    i === active ? 'text-secondary' : 'text-white/40 hover:text-white'
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
