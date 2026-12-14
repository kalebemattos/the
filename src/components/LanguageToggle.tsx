import { useLanguage } from '@/contexts/LanguageContext';
import { Globe, Check } from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const languages = [
  { code: 'pt', short: 'PT', label: 'Português' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'fr', short: 'FR', label: 'Français' },
] as const;

export function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();
  const current = languages.find(l => l.code === language) ?? languages[0];

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={t('Mudar idioma', 'Change language', 'Cambiar idioma', 'Changer de langue')}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white',
          className
        )}
      >
        <Globe className="h-4 w-4" />
        {current.short}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="min-w-[10rem] rounded-xl p-1.5">
        {languages.map(lang => (
          <DropdownMenuItem
            key={lang.code}
            onSelect={() => setLanguage(lang.code)}
            className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm"
          >
            {lang.label}
            {lang.code === language && <Check className="h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
