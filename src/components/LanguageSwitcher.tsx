import { useI18n, type Locale } from '../i18n';

const locales: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ko', label: '한' },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center bg-gray-100 rounded-full p-0.5 gap-0.5">
      {locales.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLocale(l.code)}
          className={`px-2.5 py-1 rounded-full text-[12px] font-semibold font-body transition-all duration-150 ${
            locale === l.code
              ? 'bg-navy text-white shadow-sm'
              : 'text-muted hover:text-navy'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
