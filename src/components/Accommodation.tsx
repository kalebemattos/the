import { useState, useEffect } from 'react';
import { Wifi, Snowflake, Tv, Speaker, Car } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { accommodations, type AccommodationData } from '@/data/accommodations';
import { HouseCard } from './accommodation/HouseCard';
import { HouseDetailModal } from './accommodation/HouseDetailModal';
import { Reveal } from './Reveal';
import { supabase } from '@/integrations/supabase/client';

export function Accommodation() {
  const { t } = useLanguage();
  const [selectedHouse, setSelectedHouse] = useState<AccommodationData | null>(null);
  const [coverImages, setCoverImages] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchCovers = async () => {
      const { data: galleries } = await supabase
        .from('galleries')
        .select('id, house_id')
        .not('house_id', 'is', null);

      if (!galleries?.length) return;

      // First image of each house gallery is its cover
      const results = await Promise.all(
        galleries.map(async (gallery) => {
          const { data: imgs } = await supabase
            .from('gallery_images')
            .select('url')
            .eq('gallery_id', gallery.id)
            .order('display_order', { ascending: true })
            .limit(1);
          return { houseId: gallery.house_id!, url: imgs?.[0]?.url ?? null };
        })
      );

      const map: Record<string, string> = {};
      results.forEach(({ houseId, url }) => { if (url) map[houseId] = url; });
      setCoverImages(map);
    };

    fetchCovers();
  }, []);

  const shared = [
    { icon: Wifi, label: 'Wi-Fi' },
    { icon: Snowflake, label: t('Ar-condicionado', 'Air conditioning', 'Aire acondicionado', 'Climatisation') },
    { icon: Tv, label: 'Smart TV' },
    { icon: Speaker, label: 'Alexa' },
    { icon: Car, label: t('Garagem privativa', 'Private garage', 'Garaje privado', 'Garage privé') },
  ];

  return (
    <section id="accommodation" className="relative bg-background py-24 md:py-32">
      <div className="container">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end md:gap-10">
          <Reveal className="md:col-span-7">
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.03em] text-abyss">
              {t(
                'Quatro casas, uma para cada estilo de viagem',
                'Four houses, one for every way to travel',
                'Cuatro casas, una para cada estilo de viaje',
                'Quatre maisons, une pour chaque façon de voyager'
              )}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5" delay={120}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              {t(
                'Hidromassagem na varanda, piscina privativa ou sacada com vista no andar de cima. Escolha a sua e nós cuidamos do resto.',
                'A hot tub on the balcony, a private pool or an upstairs balcony with a view. Pick yours and we take care of the rest.',
                'Jacuzzi en el balcón, piscina privada o balcón con vista en el piso superior. Elige la tuya y nosotros nos ocupamos del resto.',
                "Jacuzzi sur le balcon, piscine privée ou balcon avec vue à l'étage. Choisissez la vôtre, nous nous occupons du reste."
              )}
            </p>
          </Reveal>
        </div>

        {/* Mobile: swipeable row · md: 2 columns · lg: 4 columns */}
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4">
          {accommodations.map((house, index) => (
            <Reveal key={house.id} delay={index * 110} className="w-[78%] shrink-0 snap-start sm:w-[55%] md:w-auto">
              <HouseCard
                house={{ ...house, coverImage: coverImages[house.id] ?? house.coverImage }}
                onViewDetails={setSelectedHouse}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-14 md:mt-20">
          <div className="flex flex-col gap-4 rounded-2xl bg-muted px-6 py-6 md:flex-row md:items-center md:gap-10 md:px-8">
            <p className="shrink-0 font-display text-lg font-bold text-abyss">
              {t('Em todas as casas', 'In every house', 'En todas las casas', 'Dans toutes les maisons')}
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {shared.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-[15px] text-abyss/80">
                  <Icon className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <HouseDetailModal
        house={selectedHouse}
        open={!!selectedHouse}
        onClose={() => setSelectedHouse(null)}
      />
    </section>
  );
}
