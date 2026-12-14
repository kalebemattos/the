import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Label } from '@/components/ui/label';
import { Reveal } from './Reveal';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  // On mobile, hide the floating buttons while the booking wizard is on screen,
  // so they don't cover its buttons
  const [packagesVisible, setPackagesVisible] = useState(false);
  // Also hidden over the hero, where they would cover its buttons
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = document.getElementById('packages');
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setPackagesVisible(entry.isIntersecting), { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Open WhatsApp right away, still inside the click: Safari/iPhone blocks
    // windows opened after an await.
    const msg = `${t('Nome', 'Name', 'Nombre', 'Nom')}: ${formData.name}\n${t('Email', 'Email', 'Correo', 'Email')}: ${formData.email}\n${formData.phone ? 'Tel: ' + formData.phone + '\n' : ''}${t('Mensagem', 'Message', 'Mensaje', 'Message')}: ${formData.message}`;
    const whatsappUrl = `https://wa.me/5524999999999?text=${encodeURIComponent(msg)}`;
    const win = window.open(whatsappUrl, '_blank');
    const data = { ...formData };

    // Save to Supabase contacts table (supabase-js returns errors, it doesn't throw)
    const { error } = await supabase.from('contacts').insert({
      name: data.name,
      email: data.email || null,
      phone: data.phone || null,
      message: data.message || null,
      status: 'new',
    });
    if (error) console.error('Erro ao salvar contato:', error);

    toast.success(
      t(
        'Redirecionando para WhatsApp...',
        'Redirecting to WhatsApp...',
        'Redirigiendo a WhatsApp...',
        'Redirection vers WhatsApp...'
      )
    );

    setFormData({ name: '', email: '', phone: '', message: '' });
    setSubmitting(false);

    // Popup blocked: go to WhatsApp in this tab instead
    if (!win) window.location.href = whatsappUrl;
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/5524999999999', '_blank');
  };

  return (
    <section id="contact" className="bg-muted py-24 md:py-32">
      <div className="container">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          {/* Invitation panel */}
          <Reveal className="relative isolate flex min-h-[32rem] flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-abyss p-7 text-white md:p-12">
            <img
              src="/videos/hero-botinas-desktop.jpg"
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-abyss via-abyss/70 to-abyss/20" />

            <h2 className="max-w-lg font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-[1] tracking-[-0.03em]">
              {t('Vamos planejar sua viagem?', "Let's plan your trip", '¿Planeamos tu viaje?', 'On prépare votre voyage ?')}
            </h2>

            <div>
              <p className="max-w-md text-lg leading-relaxed text-white/80">
                {t(
                  'Fale com a nossa equipe pelo WhatsApp ou mande uma mensagem. Respondemos em português, inglês, espanhol e francês.',
                  'Talk to our team on WhatsApp or send us a message. We reply in Portuguese, English, Spanish and French.',
                  'Habla con nuestro equipo por WhatsApp o envíanos un mensaje. Respondemos en portugués, inglés, español y francés.',
                  'Parlez à notre équipe sur WhatsApp ou envoyez-nous un message. Nous répondons en portugais, anglais, espagnol et français.'
                )}
              </p>
              <button type="button" onClick={openWhatsApp} className="btn-sun mt-7">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t('Conversar no WhatsApp', 'Chat on WhatsApp', 'Hablar por WhatsApp', 'Discuter sur WhatsApp')}
              </button>

              <ul className="mt-10 flex flex-col gap-x-8 gap-y-3.5 border-t border-white/15 pt-7 text-[15px] sm:flex-row sm:flex-wrap">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                  <a href="https://wa.me/5524999999999" target="_blank" rel="noopener noreferrer" className="text-white/80 transition-colors hover:text-white">+55 24 99999-9999</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                  <a href="mailto:contato@thebestofangra.com" className="text-white/80 transition-colors hover:text-white">contato@thebestofangra.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                  <span className="text-white/80">Angra dos Reis, RJ, Brasil</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="rounded-3xl bg-background p-7 shadow-card md:p-10">
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-abyss md:text-3xl">
              {t('Envie uma mensagem', 'Send a message', 'Envía un mensaje', 'Envoyez un message')}
            </h3>
            <p className="mt-2 text-[15px] text-muted-foreground">
              {t('Ao enviar, abrimos o WhatsApp com sua mensagem pronta.', 'When you send it, WhatsApp opens with your message ready.', 'Al enviarlo, se abre WhatsApp con tu mensaje listo.', "À l'envoi, WhatsApp s'ouvre avec votre message prêt.")}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <Label htmlFor="ct-name" className="mb-1.5 block text-sm font-semibold text-abyss">{t('Nome', 'Name', 'Nombre', 'Nom')}</Label>
                <Input id="ct-name" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="h-12 rounded-xl" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="ct-email" className="mb-1.5 block text-sm font-semibold text-abyss">Email</Label>
                  <Input id="ct-email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="h-12 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="ct-phone" className="mb-1.5 block text-sm font-semibold text-abyss">{t('Telefone / WhatsApp', 'Phone / WhatsApp', 'Teléfono / WhatsApp', 'Téléphone / WhatsApp')}</Label>
                  <Input id="ct-phone" type="tel" autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="h-12 rounded-xl" />
                </div>
              </div>
              <div>
                <Label htmlFor="ct-msg" className="mb-1.5 block text-sm font-semibold text-abyss">{t('Mensagem', 'Message', 'Mensaje', 'Message')}</Label>
                <Textarea
                  id="ct-msg"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t('Quando pensa em viajar, quantas pessoas e o que gostaria de fazer.', 'When you plan to travel, how many people and what you would like to do.', 'Cuándo piensas viajar, cuántas personas y qué te gustaría hacer.', 'Quand vous pensez voyager, combien de personnes et ce que vous aimeriez faire.')}
                  className="rounded-xl"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-abyss px-7 py-4 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {t('Enviar mensagem', 'Send message', 'Enviar mensaje', 'Envoyer le message')}
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex-col gap-3 transition-[opacity,transform] duration-500 ${packagesVisible ? 'hidden lg:flex' : 'flex'} ${pastHero ? 'opacity-100 translate-y-0' : 'pointer-events-none translate-y-4 opacity-0'}`}
      >
        {/* Instagram */}
        <button
          onClick={() => window.open('https://www.instagram.com/the.best.of.angra/', '_blank')}
          className="bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-all"
          aria-label="Instagram"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </button>

        {/* WhatsApp */}
        <button
          onClick={openWhatsApp}
          className="bg-[#25D366] hover:bg-[#20BA5A] text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-all"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
