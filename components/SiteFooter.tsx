import { footerContent, siteConfig } from "@/lib/content";

const socialIcons: Record<string, React.ReactNode> = {
  Facebook: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14 9h3V5h-3c-2 0-3.5 1.5-3.5 3.5V11H8v4h2.5v6H14v-6h3l.5-4H14V9z" fill="currentColor" />
    </svg>
  ),
  Instagram: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16.4" cy="7.6" r="1" fill="currentColor" />
    </svg>
  ),
  YouTube: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 9.5l6 2.5-6 2.5z" fill="currentColor" />
    </svg>
  ),
  LinkedIn: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8.4" cy="8.6" r="1" fill="currentColor" />
      <path
        d="M8.4 11v6M12 11v6M12 13.4c0-1.6 3.6-1.9 3.6 0V17"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  ),
};

export default function SiteFooter() {
  return (
    <footer className="bg-footer-bg py-16 text-footer-ink">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-8 px-6 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <span className="font-display text-2xl font-black tracking-[0.03em] text-footer-ink">
            {siteConfig.name}
          </span>
          <p className="mt-3.5 max-w-[34ch] text-[14.5px] text-footer-muted">
            {footerContent.brandBlurb}
          </p>
          <div className="mt-4 flex gap-2.5">
            {footerContent.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-footer-line text-footer-ink transition-colors hover:bg-footer-ink/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {socialIcons[item.label]}
              </a>
            ))}
          </div>
        </div>

        {footerContent.columns.map((column) => (
          <div key={column.title}>
            <h2 className="mb-4 text-[13px] font-bold uppercase tracking-[0.08em] text-gold">
              {column.title}
            </h2>
            <ul className="flex flex-col gap-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14.5px] text-footer-muted transition-colors hover:text-footer-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-[1180px] border-t border-footer-line px-6 pt-5 text-[12.5px] text-footer-muted">
        <span>{footerContent.copyright}</span>
      </div>
    </footer>
  );
}
