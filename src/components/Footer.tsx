import { useLanguage } from '@/contexts/LanguageContext';
import { Instagram, Mail, MessageCircle, MapPin } from 'lucide-react';
import logo from '@/assets/logo-web.png';

const NAV = [
  { id: 'accommodation', pt: 'Hospedagem', en: 'Stay', es: 'Alojamiento', fr: 'Hébergement' },
  { id: 'itinerary', pt: 'Roteiro', en: 'Itinerary', es: 'Itinerario', fr: 'Itinéraire' },
  { id: 'extras', pt: 'Opcionais', en: 'Extras', es: 'Opcionales', fr: 'Options' },
  { id: 'packages', pt: 'Pacotes e valores', en: 'Packages & prices', es: 'Paquetes y precios', fr: 'Forfaits et tarifs' },
  { id: 'gallery', pt: 'Galeria', en: 'Gallery', es: 'Galería', fr: 'Galerie' },
  { id: 'contact', pt: 'Contato', en: 'Contact', es: 'Contacto', fr: 'Contact' },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="overflow-hidden bg-abyss text-white">
      <div className="container pt-20 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <img src={logo} alt="The Best of Angra" className="h-16 w-auto" style={{ mixBlendMode: 'screen' }} />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              {t(
                'Pacotes de 10 dias em Angra dos Reis com casa exclusiva, motorista particular e passeios de lancha privativa.',
                '10-day packages in Angra dos Reis with a private house, your own driver and private boat tours.',
                'Paquetes de 10 días en Angra dos Reis con casa exclusiva, chofer particular y paseos en lancha privada.',
                "Forfaits de 10 jours à Angra dos Reis avec maison privée, chauffeur particulier et sorties en bateau privé."
              )}
            </p>
            <a href="#packages" className="btn-sun mt-8 !px-6 !py-3 !text-sm">
              {t('Montar meu pacote', 'Build my package', 'Armar mi paquete', 'Créer mon forfait')}
            </a>
          </div>

          {/* Navigation */}
          <nav className="md:col-span-3" aria-label={t('Rodapé', 'Footer', 'Pie de página', 'Pied de page')}>
            <p className="mb-5 text-sm font-semibold text-white">{t('Navegue', 'Explore', 'Navega', 'Explorer')}</p>
            <ul className="space-y-3">
              {NAV.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-[15px] text-white/60 transition-colors hover:text-white">
                    {t(item.pt, item.en, item.es, item.fr)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="mb-5 text-sm font-semibold text-white">{t('Fale com a gente', 'Get in touch', 'Habla con nosotros', 'Contactez-nous')}</p>
            <ul className="space-y-3.5 text-[15px]">
              <li>
                <a href="https://wa.me/5524999999999" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 transition-colors hover:text-white">
                  <MessageCircle className="h-4 w-4 text-secondary" aria-hidden="true" />
                  +55 24 99999-9999
                </a>
              </li>
              <li>
                <a href="mailto:contato@thebestofangra.com" className="flex items-center gap-3 text-white/60 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 text-secondary" aria-hidden="true" />
                  contato@thebestofangra.com
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/the.best.of.angra/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 transition-colors hover:text-white">
                  <Instagram className="h-4 w-4 text-secondary" aria-hidden="true" />
                  @the.best.of.angra
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
                Angra dos Reis, RJ, Brasil
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} The Best of Angra. {t('Todos os direitos reservados.', 'All rights reserved.', 'Todos los derechos reservados.', 'Tous droits réservés.')}
          </p>
          <a href="#top" className="transition-colors hover:text-white">
            {t('Voltar ao topo', 'Back to top', 'Volver arriba', 'Retour en haut')}
          </a>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden="true"
        className="mt-6 select-none whitespace-nowrap text-center font-display font-extrabold leading-[0.78] tracking-[-0.05em] text-white/[0.07]"
        style={{ fontSize: 'min(9.4vw, 10.5rem)', fontStretch: '100%' }}
      >
        THE BEST OF ANGRA
      </p>
    </footer>
  );
}
