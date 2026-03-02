import { useI18n } from '../i18n';

function ChannlLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2 12 Q6 4 12 4 Q18 4 22 12 Q18 20 12 20 Q6 20 2 12Z" stroke="white" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" fill="white" />
      <path d="M12 9 L12 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="w-full bg-navy text-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-white/10 flex items-center justify-center rounded-full">
                <ChannlLogo size={18} />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight">Channl</span>
            </div>
            <p className="font-body text-[13px] text-white/60 leading-relaxed max-w-[240px]">
              {t.footer.description}
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-heading font-bold text-[14px] mb-4 text-white/90">{t.footer.product}</h4>
            <ul className="flex flex-col gap-2.5">
              {[t.footer.features, t.footer.pricing, t.footer.analytics, t.footer.scheduling].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-[13px] text-white/55 hover:text-white transition-colors duration-150">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-bold text-[14px] mb-4 text-white/90">{t.footer.company}</h4>
            <ul className="flex flex-col gap-2.5">
              {[t.footer.about, t.footer.blog, t.footer.careers, t.footer.contactUs].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-[13px] text-white/55 hover:text-white transition-colors duration-150">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-heading font-bold text-[14px] mb-4 text-white/90">{t.footer.legal}</h4>
            <ul className="flex flex-col gap-2.5">
              {[t.footer.privacy, t.footer.terms, t.footer.cookies].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-[13px] text-white/55 hover:text-white transition-colors duration-150">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[12px] text-white/40">{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            {/* X */}
            <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="X">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            {/* Threads */}
            <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Threads">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068v-.168C1.5 8.149 2.391 5.275 4.14 3.158 5.978.928 8.71-.005 12.093 0c3.366.007 6.064 1.009 8.016 2.978 1.875 1.888 2.89 4.542 2.891 7.664v.12c.002 3.12-1.014 5.775-2.89 7.664-1.952 1.97-4.65 2.97-8.016 2.978zm4.86-10.003c-.293-3.047-2.153-4.81-5.02-4.83-1.778.012-3.152.75-3.906 2.103a5.87 5.87 0 00-.753 2.934c0 2.037.96 3.551 2.707 4.249a4.808 4.808 0 001.916.365c1.84 0 3.223-.757 4.027-2.177.198-.348.35-.719.452-1.107a5.864 5.864 0 00.177-1.537zm-5.021-3.095c1.81.011 2.975.96 3.158 2.598H9.118c.24-1.677 1.413-2.61 2.907-2.598z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
