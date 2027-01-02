import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { footerContent, newsletterContent, siteConfig } from "@/lib/content";

// The logo and the oversized Malayalam name on dark green, then contact details
// and link columns.
export default function SiteFooter() {
  return (
    <footer className="pv-footer pv-on-dark">
      <div className="pv-footer-brand" aria-hidden="true">
        <BrandLogo className="pv-footer-logo" />
        <span className="pv-footer-ml" lang="ml">
          {siteConfig.nameMl}
        </span>
      </div>
      <div className="pv-footer-grid">
        <div>
          <h2>Get in touch</h2>
          <p>{footerContent.brandBlurb}</p>
          <p className="mt-3">
            <a href={`tel:${newsletterContent.phone.replace(/\s/g, "")}`}>{newsletterContent.phone}</a>
            <br />
            <a href={`mailto:${newsletterContent.email}`}>{newsletterContent.email}</a>
          </p>
        </div>
        {footerContent.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="pv-footer-base">
        <span>{footerContent.copyright}</span>
        <span>
          {footerContent.social.map((s, i) => (
            <span key={s.label}>
              {i > 0 && " · "}
              <a href={s.href}>{s.label}</a>
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
