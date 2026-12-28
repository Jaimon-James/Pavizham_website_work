import type { Metadata } from "next";
import Newsletter from "@/components/Newsletter";
import PageHero from "@/components/PageHero";
import { newsletterContent, whereToBuyContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Where to Buy & Contact",
  description: whereToBuyContent.body,
};

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow={whereToBuyContent.eyebrow} title={whereToBuyContent.title} intro={whereToBuyContent.body} />

      <section id="contact-details" className="pv-contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{whereToBuyContent.detailsTitle}</h2>
        <dl className="pv-contact-list">
          <div className="pv-contact-item">
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${newsletterContent.phone.replace(/\s/g, "")}`}>{newsletterContent.phone}</a>
            </dd>
          </div>
          <div className="pv-contact-item">
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${newsletterContent.email}`}>{newsletterContent.email}</a>
            </dd>
          </div>
        </dl>
      </section>

      <Newsletter />
    </main>
  );
}
