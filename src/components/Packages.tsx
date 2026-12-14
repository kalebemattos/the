import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { format, addDays, parseISO, startOfDay } from 'date-fns';
import { ptBR, enUS, es, fr } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';
import {
  Users, Check, Euro, Calendar as CalendarIcon, Home,
  Waves, Bath, Sofa, ChevronRight, ChevronLeft,
  Wind, Mountain, Fish, Binoculars, Anchor, Car, Star, Loader2,
  Landmark, CreditCard, Copy, CheckCircle2, ExternalLink,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// ─── Data ───────────────────────────────────────────────────────────────────

const houses = [
  {
    id: 'casa-101', name: 'Casa 101', icon: Bath,
    taglinePt: 'O Canto do Relaxamento', taglineEn: 'The Relaxation Corner',
    taglineEs: 'El Rincón del Relax', taglineFr: 'Le Coin de la Détente',
    highlightPt: 'Banheira de Hidromassagem', highlightEn: 'Hot Tub',
    highlightEs: 'Bañera de Hidromasaje', highlightFr: 'Jacuzzi',
    descPt: '2 quartos (1 suíte), varanda com hidromassagem, garagem privativa.',
    descEn: '2 bedrooms (1 suite), balcony with hot tub, private garage.',
    descEs: '2 habitaciones (1 suite), balcón con jacuzzi, garaje privado.',
    descFr: '2 chambres (1 suite), balcon avec jacuzzi, garage privé.',
  },
  {
    id: 'casa-102', name: 'Casa 102', icon: Waves,
    taglinePt: 'Piscina Privativa para Curtir o Dia Todo', taglineEn: 'Private Pool to Enjoy All Day',
    taglineEs: 'Piscina Privada para Disfrutar Todo el Día', taglineFr: 'Piscine Privée pour Profiter Toute la Journée',
    highlightPt: 'Piscina com Hidromassagem', highlightEn: 'Pool with Hydromassage',
    highlightEs: 'Piscina con Hidromasaje', highlightFr: 'Piscine avec Hydromassage',
    descPt: 'Mesma planta da 101 com piscina redonda privativa e pontos de hidromassagem.',
    descEn: 'Same layout as 101 with a private round pool and hydromassage jets.',
    descEs: 'Misma planta que la 101 con piscina redonda privada y puntos de hidromasaje.',
    descFr: 'Même plan que la 101 avec piscine ronde privée et jets d\'hydromassage.',
  },
  {
    id: 'casa-201', name: 'Casa 201', icon: Sofa,
    taglinePt: 'Tranquilidade no Piso Superior', taglineEn: 'Tranquility on the Upper Floor',
    taglineEs: 'Tranquilidad en el Piso Superior', taglineFr: "Tranquillité à l'Étage Supérieur",
    highlightPt: 'Sacada Privativa com Vista', highlightEn: 'Private Balcony with View',
    highlightEs: 'Balcón Privado con Vista', highlightFr: 'Balcon Privé avec Vue',
    descPt: '2 quartos espaçosos, sacada privativa com vista, ar-condicionado e garagem.',
    descEn: '2 spacious bedrooms, private balcony with view, air conditioning and garage.',
    descEs: '2 habitaciones espaciosas, balcón privado con vista, aire acondicionado y garaje.',
    descFr: '2 chambres spacieuses, balcon privé avec vue, climatisation et garage.',
  },
  {
    id: 'casa-202', name: 'Casa 202', icon: Sofa,
    taglinePt: 'Conforto e Calmaria no Andar Superior', taglineEn: 'Comfort and Calm on the Upper Floor',
    taglineEs: 'Confort y Calma en el Piso Superior', taglineFr: "Confort et Sérénité à l'Étage Supérieur",
    highlightPt: 'Sacada Privativa', highlightEn: 'Private Balcony',
    highlightEs: 'Balcón Privado', highlightFr: 'Balcon Privé',
    descPt: 'Mesma proposta da 201, paz e privacidade para uma estadia inesquecível.',
    descEn: 'Same concept as 201, peace and privacy for an unforgettable stay.',
    descEs: 'Misma propuesta que la 201, paz y privacidad para una estadía inolvidable.',
    descFr: 'Même concept que la 201, paix et intimité pour un séjour inoubliable.',
  },
];

const packages = [
  { people: 1, price: 3000 },
  { people: 2, price: 4000 },
  { people: 4, price: 5000 },
  { people: 5, price: 5700 },
  { people: 6, price: 6000 },
];

const extras = [
  {
    id: 'paragliding', icon: Wind,
    namePt: 'Voo de Parapente', nameEn: 'Paragliding Flight',
    nameEs: 'Vuelo de Parapente', nameFr: 'Vol en Parapente',
    descPt: 'Voe sobre as montanhas e o mar de Angra com vista incrível.',
    descEn: 'Fly over the mountains and sea of Angra with incredible views.',
    descEs: 'Vuela sobre las montañas y el mar de Angra con vistas increíbles.',
    descFr: 'Survolez les montagnes et la mer d\'Angra avec des vues incroyables.',
    prices: { 1: 350, 2: 450, 3: 550, 6: 850 } as Record<number, number>,
  },
  {
    id: 'rio', icon: Mountain,
    namePt: 'Cristo Redentor & Pão de Açúcar', nameEn: 'Christ the Redeemer & Sugarloaf',
    nameEs: 'Cristo Redentor y Pan de Azúcar', nameFr: 'Christ Rédempteur & Pain de Sucre',
    descPt: 'Passeio de um dia ao Rio de Janeiro nos principais pontos turísticos.',
    descEn: 'Full-day trip to Rio de Janeiro\'s main tourist spots.',
    descEs: 'Excursión de un día a los principales atractivos turísticos de Río de Janeiro.',
    descFr: 'Excursion d\'une journée aux principaux sites touristiques de Rio de Janeiro.',
    prices: { 1: 350, 2: 450, 3: 550, 6: 850 } as Record<number, number>,
  },
  {
    id: 'aquarium', icon: Fish,
    namePt: 'AquaRio / BioParque', nameEn: 'AquaRio / BioParque',
    nameEs: 'AquaRio / BioParque', nameFr: 'AquaRio / BioParque',
    descPt: 'Visite o maior aquário da América do Sul ou o zoológico do Rio.',
    descEn: 'Visit the largest aquarium in South America or Rio\'s zoo.',
    descEs: 'Visita el acuario más grande de América del Sur o el zoológico de Río.',
    descFr: 'Visitez le plus grand aquarium d\'Amérique du Sud ou le zoo de Rio.',
    prices: { 1: 350, 2: 450, 3: 550, 6: 850 } as Record<number, number>,
  },
  {
    id: 'diving', icon: Fish,
    namePt: 'Mergulho Subaquático', nameEn: 'Scuba Diving',
    nameEs: 'Buceo Submarino', nameFr: 'Plongée Sous-Marine',
    descPt: 'Explore a vida marinha nas águas cristalinas das ilhas de Angra.',
    descEn: 'Explore marine life in the crystal-clear waters around Angra\'s islands.',
    descEs: 'Explora la vida marina en las aguas cristalinas alrededor de las islas de Angra.',
    descFr: 'Explorez la vie marine dans les eaux cristallines des îles d\'Angra.',
    prices: { 1: 400, 2: 550, 3: 650, 6: 950 } as Record<number, number>,
  },
];

const QTY_OPTIONS = [1, 2, 3, 6];
const TOTAL_STEPS = 5;

const included = [
  { icon: Home, pt: 'Hospedagem completa por 10 dias', en: 'Full accommodation for 10 days', es: 'Alojamiento completo por 10 días', fr: 'Hébergement complet pendant 10 jours' },
  { icon: Car, pt: 'Motorista privado durante toda a estadia', en: 'Private driver throughout the stay', es: 'Conductor privado durante toda la estancia', fr: 'Chauffeur privé pendant tout le séjour' },
  { icon: Anchor, pt: 'Dois passeios de lancha privativa', en: 'Two private boat tours', es: 'Dos paseos en lancha privada', fr: 'Deux excursions en bateau privé' },
  { icon: Binoculars, pt: 'Visitas guiadas — ilhas, cachoeiras e cultura', en: 'Guided visits — islands, waterfalls and culture', es: 'Visitas guiadas — islas, cascadas y cultura', fr: 'Visites guidées — îles, cascades et culture' },
  { icon: Star, pt: 'Assistência para passagens aéreas Europa–Rio', en: 'Assistance for Europe–Rio airline tickets', es: 'Asistencia para vuelos Europa–Río', fr: 'Assistance pour les billets Europe–Rio' },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function Packages() {
  const { t, language } = useLanguage();
  const calendarLocale = { pt: ptBR, en: enUS, es, fr }[language];

  // Wizard state
  const [step, setStep] = useState(1);
  const [checkInDate, setCheckInDate] = useState<Date>();
  const [selectedPeople, setSelectedPeople] = useState<number>(2);
  const [selectedHouse, setSelectedHouse] = useState<string>('casa-101');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [extraQty, setExtraQty] = useState<Record<string, number>>({});

  // Form
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [wiseModalOpen, setWiseModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [wiseConfig, setWiseConfig] = useState({ iban: '', bic: '', accountName: '', paymentLink: '' });

  // Supabase data
  const [coverImages, setCoverImages] = useState<Record<string, string>>({});
  const [sectionVisible, setSectionVisible] = useState(false);
  const [occupiedRanges, setOccupiedRanges] = useState<{ houseId: string; start: Date; end: Date }[]>([]);

  useEffect(() => {
    // Fetch house cover images
    (async () => {
      const { data: galleries } = await supabase.from('galleries').select('id, house_id').not('house_id', 'is', null);
      if (!galleries?.length) return;
      const results = await Promise.all(
        galleries.map(async (g) => {
          const { data: imgs } = await supabase.from('gallery_images').select('url').eq('gallery_id', g.id).order('display_order', { ascending: true }).limit(1);
          return { houseId: g.house_id!, url: imgs?.[0]?.url ?? null };
        })
      );
      const map: Record<string, string> = {};
      results.forEach(({ houseId, url }) => { if (url) map[houseId] = url; });
      setCoverImages(map);
    })();

    // Fetch bookings for availability
    (async () => {
      const { data } = await supabase.from('bookings').select('house_id, check_in, check_out').eq('status', 'confirmed');
      if (data?.length) {
        setOccupiedRanges(data.map(b => ({
          houseId: b.house_id,
          start: parseISO(b.check_in),
          end: parseISO(b.check_out),
        })));
      }
    })();
  }, []);

  useEffect(() => {
    const el = document.getElementById('packages');
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setSectionVisible(entry.isIntersecting), { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // "Reservar" button inside a house's detail modal pre-selects that house
  useEffect(() => {
    const onPreselect = (e: Event) => {
      const houseId = (e as CustomEvent<string>).detail;
      if (!houses.some(h => h.id === houseId)) return;
      setSelectedHouse(houseId);
      setCheckInDate(undefined);
      setStep(3);
    };
    window.addEventListener('preselect-house', onPreselect);
    return () => window.removeEventListener('preselect-house', onPreselect);
  }, []);

  // "Adicionar ao meu pacote" in the extras section ticks that extra here
  useEffect(() => {
    const onExtra = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (!extras.some(x => x.id === id)) return;
      setSelectedExtras(prev => (prev.includes(id) ? prev : [...prev, id]));
      toast.success(t('Opcional adicionado ao seu pacote', 'Extra added to your package', 'Opcional añadido a tu paquete', 'Option ajoutée à votre forfait'));
    };
    window.addEventListener('preselect-extra', onExtra);
    return () => window.removeEventListener('preselect-extra', onExtra);
  }, [t]);

  // Fetch Wise config from site_config
  useEffect(() => {
    supabase.from('site_config')
      .select('key, value')
      .in('key', ['wise_iban', 'wise_bic', 'wise_account_name', 'wise_payment_link'])
      .then(({ data }) => {
        if (data?.length) {
          const cfg: Record<string, string> = {};
          data.forEach(d => { cfg[d.key] = d.value; });
          setWiseConfig({
            iban: cfg.wise_iban ?? '',
            bic: cfg.wise_bic ?? '',
            accountName: cfg.wise_account_name ?? 'The Best of Angra',
            paymentLink: cfg.wise_payment_link ?? '',
          });
        }
      });
  }, []);

  // ─── Helpers ──────────────────────────────────────────────────────────────

  const selectedPackage = packages.find(p => p.people === selectedPeople) || packages[1];
  const selectedHouseData = houses.find(h => h.id === selectedHouse);

  const getExtraPrice = (extraId: string) => {
    const extra = extras.find(e => e.id === extraId);
    if (!extra) return 0;
    const qty = extraQty[extraId] ?? 1;
    const keys = Object.keys(extra.prices).map(Number).sort((a, b) => a - b);
    const key = keys.filter(k => k <= qty).pop() ?? keys[0];
    return extra.prices[key];
  };

  const extrasTotal = selectedExtras.reduce((sum, id) => sum + getExtraPrice(id), 0);
  const totalPrice = selectedPackage.price + extrasTotal;

  const toggleExtra = (extraId: string) => {
    setSelectedExtras(prev =>
      prev.includes(extraId) ? prev.filter(id => id !== extraId) : [...prev, extraId]
    );
  };

  const setQty = (extraId: string, qty: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setExtraQty(prev => ({ ...prev, [extraId]: qty }));
    setSelectedExtras(prev => (prev.includes(extraId) ? prev : [...prev, extraId]));
  };

  const STAY_DAYS = 10;

  // Does a 10-day stay starting on `date` overlap any confirmed booking of `houseId`?
  const stayConflicts = (houseId: string, date: Date) => {
    const stayStart = startOfDay(date);
    const stayEnd = addDays(stayStart, STAY_DAYS);
    return occupiedRanges.some(
      r => r.houseId === houseId && stayStart < r.end && stayEnd > r.start
    );
  };

  const houseConflict = !!checkInDate && stayConflicts(selectedHouse, checkInDate);
  const canAdvance = step !== 3 || (!!checkInDate && !houseConflict);

  const goNext = () => {
    if (!canAdvance) {
      toast.error(t('Escolha uma data de check-in disponível para esta casa.', 'Choose an available check-in date for this house.', 'Elija una fecha de check-in disponible para esta casa.', 'Choisissez une date d\'arrivée disponible pour cette maison.'));
      return;
    }
    setStep(s => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error(t('Nome obrigatório', 'Name required', 'Nombre requerido', 'Nom requis')); return; }
    if (!checkInDate || houseConflict) {
      toast.error(t('Escolha uma data de check-in disponível.', 'Choose an available check-in date.', 'Elija una fecha de check-in disponible.', 'Choisissez une date d\'arrivée disponible.'));
      setStep(3);
      return;
    }

    setSubmitting(true);

    const extrasText = selectedExtras.map(id => {
      const ex = extras.find(e => e.id === id);
      if (!ex) return '';
      const qty = extraQty[id] ?? 1;
      return `${t(ex.namePt, ex.nameEn, ex.nameEs, ex.nameFr)} (${qty}x) €${getExtraPrice(id)}`;
    }).filter(Boolean).join(', ');

    const message = `Pacote ${selectedPeople}px · ${selectedHouseData?.name} · Check-in: ${format(checkInDate, 'dd/MM/yyyy')} · Check-out: ${format(addDays(checkInDate, STAY_DAYS), 'dd/MM/yyyy')} · Total: €${totalPrice}${extrasText ? ' · Extras: ' + extrasText : ''}`;

    // Save lead to contacts table (supabase-js returns errors instead of throwing)
    const { error: insertError } = await supabase.from('contacts').insert({
        name: form.name,
        email: form.email || null,
        phone: form.phone || null,
        house_interest: selectedHouse,
        num_guests: selectedPeople,
        travel_period: checkInDate ? format(checkInDate, 'yyyy-MM-dd') : null,
        message,
        status: 'new',
      });

    if (insertError) {
      console.error('Erro ao salvar pré-reserva:', insertError);
      toast.error(t(
        'Não conseguimos registrar sua pré-reserva. Tente novamente ou fale conosco pelo WhatsApp.',
        'We could not register your pre-booking. Please try again or contact us on WhatsApp.',
        'No pudimos registrar su pre-reserva. Inténtelo de nuevo o contáctenos por WhatsApp.',
        'Nous n\'avons pas pu enregistrer votre pré-réservation. Réessayez ou contactez-nous sur WhatsApp.'
      ));
      setSubmitting(false);
      return;
    }

    // ── Wise (bank transfer or payment link) ─────────────────────────────────
    toast.success(t('Pré-reserva registrada!', 'Pre-booking registered!', '¡Pre-reserva registrada!', 'Pré-réservation enregistrée!'));
    setWiseModalOpen(true);
    setSubmitting(false);
  };

  // ─── Step labels ──────────────────────────────────────────────────────────

  const stepLabels = [
    t('Pessoas', 'People', 'Personas', 'Personnes'),
    t('Casa', 'House', 'Casa', 'Maison'),
    t('Data', 'Dates', 'Fecha', 'Dates'),
    t('Extras', 'Extras', 'Extras', 'Extras'),
    t('Seus dados', 'Your details', 'Tus datos', 'Vos coordonnées'),
  ];

  const numberLocale = { pt: 'pt-BR', en: 'en-GB', es: 'es-ES', fr: 'fr-FR' }[language];
  const eur = (n: number) => `€${n.toLocaleString(numberLocale)}`;
  const peopleLabel = (n: number) => n === 1 ? t('pessoa', 'person', 'persona', 'personne') : t('pessoas', 'people', 'personas', 'personnes');
  const extraName = (id: string) => {
    const ex = extras.find(e => e.id === id);
    return ex ? t(ex.namePt, ex.nameEn, ex.nameEs, ex.nameFr) : '';
  };

  const stepHeading = (title: string, help: string) => (
    <div className="mb-7">
      <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-abyss md:text-3xl">{title}</h3>
      <p className="mt-2 text-[15px] text-muted-foreground">{help}</p>
    </div>
  );

  // Booking summary (sidebar on desktop, inside the last step on mobile)
  const summary = (
    <div className="space-y-4 text-[15px]">
      <div className="flex justify-between gap-4">
        <span className="text-white/60">{t('Pacote 10 dias', '10-day package', 'Paquete 10 días', 'Forfait 10 jours')}</span>
        <span className="text-right font-semibold">{selectedPeople} {peopleLabel(selectedPeople)} · {eur(selectedPackage.price)}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-white/60">{t('Casa', 'House', 'Casa', 'Maison')}</span>
        <span className="font-semibold">{step >= 2 ? selectedHouseData?.name : '—'}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-white/60">{t('Datas', 'Dates', 'Fechas', 'Dates')}</span>
        <span className="text-right font-semibold">
          {checkInDate ? `${format(checkInDate, 'dd/MM')} → ${format(addDays(checkInDate, STAY_DAYS), 'dd/MM/yyyy')}` : '—'}
        </span>
      </div>
      {selectedExtras.length > 0 && (
        <div className="space-y-2 border-t border-white/10 pt-4">
          {selectedExtras.map(id => (
            <div key={id} className="flex justify-between gap-4">
              <span className="text-white/60">{extraName(id)} <span className="text-white/40">({extraQty[id] ?? 1}x)</span></span>
              <span className="font-semibold">{eur(getExtraPrice(id))}</span>
            </div>
          ))}
        </div>
      )}
      <div className="flex items-end justify-between border-t border-white/15 pt-5">
        <span className="text-white/70">{t('Total', 'Total', 'Total', 'Total')}</span>
        <span key={totalPrice} className="animate-scale-in font-display text-4xl font-extrabold tracking-[-0.02em] text-secondary">
          {eur(totalPrice)}
        </span>
      </div>
    </div>
  );

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <>
    <section id="packages" className="relative bg-muted py-24 md:py-32">
      <div className="container">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end md:gap-10">
          <Reveal className="md:col-span-7">
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.03em] text-abyss">
              {t('Monte seu pacote', 'Build your package', 'Arma tu paquete', 'Composez votre forfait')}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5" delay={120}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              {t(
                'Escolha pessoas, casa e data, e veja o valor na hora. Você faz a pré-reserva agora e confirma com uma transferência.',
                'Choose people, house and dates and see the price instantly. Pre-book now and confirm with a bank transfer.',
                'Elige personas, casa y fecha y ve el precio al instante. Haz la pre-reserva ahora y confirma con una transferencia.',
                "Choisissez personnes, maison et dates et voyez le prix tout de suite. Pré-réservez maintenant et confirmez par virement."
              )}
            </p>
          </Reveal>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] xl:gap-10">
          {/* ── Wizard ── */}
          <Reveal className="rounded-3xl bg-background p-5 shadow-card sm:p-8 md:p-10">
            {/* Stepper */}
            <ol className="mb-10 grid grid-cols-5 gap-2">
              {stepLabels.map((label, i) => {
                const num = i + 1;
                const done = step > num;
                const current = step === num;
                return (
                  <li key={num}>
                    <button
                      type="button"
                      onClick={() => done && setStep(num)}
                      disabled={!done}
                      aria-current={current ? 'step' : undefined}
                      className="group w-full text-left disabled:cursor-default"
                    >
                      <span className="block h-1 overflow-hidden rounded-full bg-abyss/10">
                        <span
                          className={cn(
                            'block h-full origin-left rounded-full bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                            done || current ? 'scale-x-100' : 'scale-x-0'
                          )}
                        />
                      </span>
                      <span
                        className={cn(
                          'mt-2.5 flex items-center gap-1.5 text-xs font-semibold transition-colors sm:text-sm',
                          current ? 'text-abyss' : done ? 'text-accent group-hover:text-abyss' : 'text-muted-foreground/70'
                        )}
                      >
                        {done ? <Check className="h-3.5 w-3.5 shrink-0" /> : <span className="tabular-nums">{num}.</span>}
                        <span className="hidden truncate sm:inline">{label}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div key={step} className="animate-fade-in-up">
              {/* STEP 1 — People */}
              {step === 1 && (
                <>
                  {stepHeading(
                    t('Quantas pessoas vão?', 'How many people are travelling?', '¿Cuántas personas viajan?', 'Combien de personnes voyagent ?'),
                    t('O valor do pacote de 10 dias muda conforme o grupo.', 'The 10-day package price depends on group size.', 'El precio del paquete de 10 días depende del grupo.', 'Le prix du forfait de 10 jours dépend du groupe.')
                  )}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                    {packages.map(pkg => {
                      const sel = selectedPeople === pkg.people;
                      return (
                        <button
                          key={pkg.people}
                          type="button"
                          aria-pressed={sel}
                          onClick={() => { setSelectedPeople(pkg.people); setTimeout(() => setStep(2), 280); }}
                          className={cn(
                            'group relative rounded-2xl border-2 p-5 text-left transition-all duration-300 hover:-translate-y-0.5',
                            sel ? 'border-accent bg-accent/[0.06] shadow-[0_12px_30px_-14px_hsl(175_76%_40%/0.6)]' : 'border-border hover:border-abyss/25'
                          )}
                        >
                          {sel && <Check className="absolute right-4 top-4 h-4 w-4 text-accent" />}
                          <span className="block font-display text-5xl font-extrabold leading-none tracking-[-0.03em] text-abyss">{pkg.people}</span>
                          <span className="mt-1 block text-sm text-muted-foreground">{peopleLabel(pkg.people)}</span>
                          <span className="mt-5 block text-lg font-bold text-primary">{eur(pkg.price)}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* STEP 2 — House */}
              {step === 2 && (
                <>
                  {stepHeading(
                    t('Qual casa você prefere?', 'Which house do you prefer?', '¿Qué casa prefieres?', 'Quelle maison préférez-vous ?'),
                    t('Todas têm Wi-Fi, ar-condicionado, Smart TV, Alexa e garagem privativa.', 'All have Wi-Fi, air conditioning, Smart TV, Alexa and a private garage.', 'Todas tienen Wi-Fi, aire acondicionado, Smart TV, Alexa y garaje privado.', 'Toutes ont Wi-Fi, climatisation, Smart TV, Alexa et garage privé.')
                  )}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {houses.map(house => {
                      const Icon = house.icon;
                      const sel = selectedHouse === house.id;
                      const busy = !!checkInDate && stayConflicts(house.id, checkInDate);
                      return (
                        <button
                          key={house.id}
                          type="button"
                          aria-pressed={sel}
                          onClick={() => {
                            setSelectedHouse(house.id);
                            if (checkInDate && stayConflicts(house.id, checkInDate)) setCheckInDate(undefined);
                            setTimeout(() => setStep(3), 280);
                          }}
                          className={cn(
                            'group overflow-hidden rounded-2xl border-2 text-left transition-all duration-300 hover:-translate-y-0.5',
                            sel ? 'border-accent shadow-[0_12px_30px_-14px_hsl(175_76%_40%/0.6)]' : 'border-border hover:border-abyss/25'
                          )}
                        >
                          <div className="relative h-40 overflow-hidden bg-abyss">
                            {coverImages[house.id] ? (
                              <img src={coverImages[house.id]} alt="" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                            ) : (
                              <div className="flex h-full items-center justify-center bg-gradient-to-br from-abyss to-primary">
                                <Icon className="h-10 w-10 text-white/30" />
                              </div>
                            )}
                            {sel && (
                              <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white">
                                <Check className="h-4 w-4" />
                              </span>
                            )}
                            {busy && (
                              <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-abyss">
                                {t('Ocupada nessa data', 'Taken on these dates', 'Ocupada en esa fecha', 'Occupée à ces dates')}
                              </span>
                            )}
                          </div>
                          <div className="p-5">
                            <p className="font-display text-xl font-extrabold tracking-[-0.01em] text-abyss">{house.name}</p>
                            <p className="mt-0.5 text-sm font-medium text-primary">{t(house.highlightPt, house.highlightEn, house.highlightEs, house.highlightFr)}</p>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(house.descPt, house.descEn, house.descEs, house.descFr)}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* STEP 3 — Dates */}
              {step === 3 && (
                <>
                  {stepHeading(
                    t(`Quando você chega na ${selectedHouseData?.name}?`, `When do you arrive at ${selectedHouseData?.name}?`, `¿Cuándo llegas a la ${selectedHouseData?.name}?`, `Quand arrivez-vous à la ${selectedHouseData?.name} ?`),
                    t('Escolha o dia do check-in. Datas em cinza já estão ocupadas nesta casa.', 'Pick your check-in day. Greyed-out dates are already taken for this house.', 'Elige el día del check-in. Las fechas en gris ya están ocupadas en esta casa.', "Choisissez le jour d'arrivée. Les dates grisées sont déjà prises pour cette maison.")
                  )}
                  <div className="grid items-start gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
                    <Calendar
                      mode="single"
                      locale={calendarLocale}
                      selected={checkInDate}
                      onSelect={setCheckInDate}
                      disabled={(date) => date < startOfDay(addDays(new Date(), 1)) || stayConflicts(selectedHouse, date)}
                      className="pointer-events-auto mx-auto rounded-2xl border border-border p-4 md:mx-0"
                    />
                    <div className="grid gap-3">
                      {[
                        { label: t('Check-in', 'Check-in', 'Check-in', 'Arrivée'), date: checkInDate },
                        { label: t('Check-out', 'Check-out', 'Check-out', 'Départ'), date: checkInDate ? addDays(checkInDate, STAY_DAYS) : undefined },
                      ].map(row => (
                        <div key={row.label} className="rounded-2xl bg-muted px-5 py-4">
                          <p className="text-sm text-muted-foreground">{row.label}</p>
                          <p className="mt-1 font-display text-2xl font-extrabold tracking-[-0.01em] text-abyss">
                            {row.date ? format(row.date, 'dd/MM/yyyy') : '—'}
                          </p>
                        </div>
                      ))}
                      <p className="flex items-center gap-2 px-1 text-sm text-muted-foreground">
                        <CalendarIcon className="h-4 w-4 text-accent" />
                        {t('10 dias de experiência completa', '10 days, everything planned', '10 días de experiencia completa', '10 jours tout compris')}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* STEP 4 — Extras */}
              {step === 4 && (
                <>
                  {stepHeading(
                    t('Quer adicionar experiências?', 'Add some experiences?', '¿Quieres añadir experiencias?', 'Ajouter des expériences ?'),
                    t('Opcional. Escolha a experiência e quantas pessoas participam.', 'Optional. Pick the experience and how many people take part.', 'Opcional. Elige la experiencia y cuántas personas participan.', "Optionnel. Choisissez l'expérience et le nombre de participants.")
                  )}
                  <div className="space-y-3">
                    {extras.map(extra => {
                      const sel = selectedExtras.includes(extra.id);
                      const currentQty = extraQty[extra.id] ?? 1;
                      const Icon = extra.icon;
                      return (
                        <div
                          key={extra.id}
                          className={cn(
                            'rounded-2xl border-2 p-4 transition-colors duration-300 sm:p-5',
                            sel ? 'border-accent bg-accent/[0.05]' : 'border-border'
                          )}
                        >
                          <label htmlFor={`x-${extra.id}`} className="flex cursor-pointer items-start gap-4">
                            <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors', sel ? 'bg-accent text-white' : 'bg-muted text-abyss')}>
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-start justify-between gap-3">
                                <span className="font-semibold text-abyss">{t(extra.namePt, extra.nameEn, extra.nameEs, extra.nameFr)}</span>
                                <span className="shrink-0 font-bold text-primary">{eur(getExtraPrice(extra.id))}</span>
                              </span>
                              <span className="mt-1 block text-sm text-muted-foreground">{t(extra.descPt, extra.descEn, extra.descEs, extra.descFr)}</span>
                            </span>
                            <Checkbox id={`x-${extra.id}`} checked={sel} onCheckedChange={() => toggleExtra(extra.id)} className="mt-1" />
                          </label>
                          <div className="mt-4 flex flex-wrap gap-1.5 sm:pl-[3.75rem]" role="group" aria-label={t('Participantes', 'Participants', 'Participantes', 'Participants')}>
                            {QTY_OPTIONS.map(qty => (
                              <button
                                key={qty}
                                type="button"
                                onClick={e => setQty(extra.id, qty, e)}
                                aria-pressed={sel && currentQty === qty}
                                className={cn(
                                  'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                                  sel && currentQty === qty ? 'border-accent bg-accent text-white' : 'border-border text-muted-foreground hover:border-abyss/30 hover:text-abyss'
                                )}
                              >
                                {qty} {peopleLabel(qty)} <span className="opacity-70">· {eur(extra.prices[qty])}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* STEP 5 — Details + pre-booking */}
              {step === 5 && (
                <>
                  {stepHeading(
                    t('Quase lá! Seus dados para a pré-reserva', 'Almost there! Your details for the pre-booking', '¡Casi listo! Tus datos para la pre-reserva', 'Presque fini ! Vos coordonnées pour la pré-réservation'),
                    t('Em seguida mostramos os dados para pagamento.', 'Next, we show you the payment details.', 'A continuación te mostramos los datos de pago.', 'Ensuite, nous affichons les coordonnées de paiement.')
                  )}

                  {/* Summary inline on mobile/tablet */}
                  <div className="mb-7 rounded-2xl bg-abyss p-5 text-white lg:hidden">{summary}</div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="bk-name" className="mb-1.5 block text-sm font-semibold text-abyss">{t('Nome completo', 'Full name', 'Nombre completo', 'Nom complet')} *</Label>
                      <Input id="bk-name" required autoComplete="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="h-12 rounded-xl" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="bk-email" className="mb-1.5 block text-sm font-semibold text-abyss">Email</Label>
                        <Input id="bk-email" type="email" autoComplete="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="h-12 rounded-xl" />
                      </div>
                      <div>
                        <Label htmlFor="bk-phone" className="mb-1.5 block text-sm font-semibold text-abyss">{t('Telefone / WhatsApp', 'Phone / WhatsApp', 'Teléfono / WhatsApp', 'Téléphone / WhatsApp')}</Label>
                        <Input id="bk-phone" type="tel" autoComplete="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="h-12 rounded-xl" />
                      </div>
                    </div>
                    <button type="submit" disabled={submitting} className="btn-sun mt-2 w-full !py-4 !text-base disabled:opacity-70">
                      {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Landmark className="h-5 w-5" />}
                      {t('Fazer pré-reserva e ver pagamento', 'Pre-book and see payment details', 'Pre-reservar y ver el pago', 'Pré-réserver et voir le paiement')}
                    </button>
                    <p className="text-center text-xs text-muted-foreground">
                      {t('Transferência bancária SEPA via Wise — sem taxas para clientes europeus.', 'SEPA bank transfer via Wise — no extra fees for European clients.', 'Transferencia SEPA vía Wise — sin cargos para clientes europeos.', 'Virement SEPA via Wise — sans frais pour les clients européens.')}
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* Navigation */}
            <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
              <button
                type="button"
                onClick={() => setStep(s => Math.max(1, s - 1))}
                disabled={step === 1}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-semibold text-abyss transition-colors hover:bg-muted disabled:invisible"
              >
                <ChevronLeft className="h-4 w-4" />
                {t('Voltar', 'Back', 'Volver', 'Retour')}
              </button>
              {step < TOTAL_STEPS && (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canAdvance}
                  className="inline-flex items-center gap-1.5 rounded-full bg-abyss px-6 py-3 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary disabled:translate-y-0 disabled:opacity-40"
                >
                  {step === 4 ? t('Continuar', 'Continue', 'Continuar', 'Continuer') : t('Próximo', 'Next', 'Siguiente', 'Suivant')}
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </Reveal>

          {/* ── Sticky summary (desktop) ── */}
          <Reveal delay={150} className="hidden lg:sticky lg:top-24 lg:block">
            <aside className="rounded-3xl bg-abyss p-7 text-white shadow-elegant">
              <h3 className="mb-6 font-display text-2xl font-extrabold tracking-[-0.02em]">
                {t('Seu pacote', 'Your package', 'Tu paquete', 'Votre forfait')}
              </h3>
              {summary}
            </aside>
            <div className="mt-4 rounded-3xl bg-background p-7 shadow-card">
              <p className="mb-4 font-display text-lg font-extrabold text-abyss">{t('Já incluso', 'Already included', 'Ya incluido', 'Déjà inclus')}</p>
              <ul className="space-y-3">
                {included.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <li key={i} className="flex items-start gap-3 text-sm leading-snug text-muted-foreground">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {t(item.pt, item.en, item.es, item.fr)}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── Sticky price bar (mobile) ── */}
      {step > 1 && sectionVisible && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-white/10 bg-abyss/95 px-5 py-3 text-white backdrop-blur lg:hidden">
          <div>
            <p className="text-xs text-white/60">{t('Total estimado', 'Estimated total', 'Total estimado', 'Total estimé')}</p>
            <p className="font-display text-xl font-extrabold text-secondary">{eur(totalPrice)}</p>
          </div>
          {step < TOTAL_STEPS && (
            <button type="button" onClick={goNext} disabled={!canAdvance} className="btn-sun !px-5 !py-2.5 !text-sm disabled:opacity-50">
              {t('Próximo', 'Next', 'Siguiente', 'Suivant')}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </section>

    {/* ── Wise bank transfer modal ──────────────────────────────────────── */}
    {wiseModalOpen && (
      <Dialog open={wiseModalOpen} onOpenChange={setWiseModalOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Landmark className="h-5 w-5 text-primary" />
              {wiseConfig.iban
                ? t('Dados para Transferência Bancária', 'Bank Transfer Details', 'Datos de Transferencia Bancaria', 'Coordonnées bancaires')
                : t('Pré-reserva registrada', 'Pre-booking registered', 'Pre-reserva registrada', 'Pré-réservation enregistrée')}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {!wiseConfig.iban && (
              <p className="text-sm rounded-lg bg-amber-50 border border-amber-200 text-amber-800 p-3">
                {t(
                  'Sua pré-reserva foi registrada. Envie-nos uma mensagem no WhatsApp e passaremos os dados bancários para o pagamento.',
                  'Your pre-booking is registered. Send us a WhatsApp message and we will share the bank details for payment.',
                  'Su pre-reserva está registrada. Envíenos un mensaje por WhatsApp y le pasaremos los datos bancarios para el pago.',
                  'Votre pré-réservation est enregistrée. Envoyez-nous un message WhatsApp et nous vous transmettrons les coordonnées bancaires.'
                )}
              </p>
            )}
            {wiseConfig.iban && <p className="text-sm text-muted-foreground">
              {t(
                'Faça uma transferência SEPA com os dados abaixo. Após o envio, nos mande o comprovante pelo WhatsApp para confirmarmos a reserva.',
                'Make a SEPA transfer using the details below. After sending, share the receipt on WhatsApp to confirm your booking.',
                'Realiza una transferencia SEPA con los datos a continuación. Tras el envío, comparte el comprobante por WhatsApp para confirmar la reserva.',
                'Effectuez un virement SEPA avec les coordonnées ci-dessous. Après l\'envoi, partagez le reçu sur WhatsApp pour confirmer votre réservation.',
              )}
            </p>}

            {/* Bank details rows */}
            {[
              { label: t('Beneficiário', 'Beneficiary', 'Beneficiario', 'Bénéficiaire'), value: wiseConfig.accountName || 'The Best of Angra' },
              ...(wiseConfig.iban ? [{ label: 'IBAN', value: wiseConfig.iban, copy: true }] : []),
              ...(wiseConfig.bic ? [{ label: 'BIC / SWIFT', value: wiseConfig.bic, copy: true }] : []),
              { label: t('Valor', 'Amount', 'Monto', 'Montant'), value: `€ ${totalPrice}`, highlight: true },
              { label: t('Referência', 'Reference', 'Referencia', 'Référence'), value: `${form.name} — The Best of Angra`, copy: true },
            ].map((row: { label: string; value: string; copy?: boolean; highlight?: boolean }) => (
              <div key={row.label} className={`flex items-center justify-between gap-3 p-3 rounded-lg ${row.highlight ? 'bg-primary/10 border border-primary/20' : 'bg-muted/60'}`}>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{row.label}</p>
                  <p className={`text-sm font-semibold truncate ${row.highlight ? 'text-primary text-base' : ''}`}>{row.value}</p>
                </div>
                {row.copy && (
                  <button
                    type="button"
                    className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => {
                      navigator.clipboard.writeText(row.value);
                      setCopiedField(row.label);
                      setTimeout(() => setCopiedField(null), 2000);
                    }}
                  >
                    {copiedField === row.label
                      ? <CheckCircle2 className="h-4 w-4 text-green-500" />
                      : <Copy className="h-4 w-4" />}
                  </button>
                )}
              </div>
            ))}

            <a
              href={`https://wa.me/5524999999999?text=${encodeURIComponent(
                (wiseConfig.iban
                  ? t('Olá! Acabei de fazer a transferência para a reserva.', 'Hi! I just made the bank transfer for the booking.', '¡Hola! Acabo de realizar la transferencia para la reserva.', 'Bonjour! Je viens d\'effectuer le virement pour la réservation.')
                  : t('Olá! Fiz uma pré-reserva e gostaria dos dados para pagamento.', 'Hi! I made a pre-booking and would like the payment details.', '¡Hola! Hice una pre-reserva y quisiera los datos para el pago.', 'Bonjour! J\'ai fait une pré-réservation et je voudrais les coordonnées de paiement.'))
                + `\n${t('Nome', 'Name', 'Nombre', 'Nom')}: ${form.name}\nTotal: €${totalPrice}\n${t('Casa', 'House', 'Casa', 'Maison')}: ${selectedHouseData?.name}\nCheck-in: ${checkInDate ? format(checkInDate, 'dd/MM/yyyy') : ''}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold text-sm transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {wiseConfig.iban
                ? t('Enviar comprovante no WhatsApp', 'Send receipt on WhatsApp', 'Enviar comprobante por WhatsApp', 'Envoyer le reçu sur WhatsApp')
                : t('Pedir dados de pagamento no WhatsApp', 'Ask for payment details on WhatsApp', 'Pedir datos de pago por WhatsApp', 'Demander les coordonnées sur WhatsApp')}
            </a>

            {wiseConfig.paymentLink && (
              <a
                href={wiseConfig.paymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-semibold text-sm transition-colors border border-primary/20"
              >
                <CreditCard className="w-4 h-4" />
                {t('Pagar com cartão via Wise', 'Pay by card via Wise', 'Pagar con tarjeta vía Wise', 'Payer par carte via Wise')}
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </DialogContent>
      </Dialog>
    )}
    </>
  );
}
