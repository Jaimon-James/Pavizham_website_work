// Opening block for inner pages: small eyebrow, oversized orange title and an
// optional intro paragraph.
export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="pv-page-hero">
      <p className="pv-eyebrow">{eyebrow}</p>
      <h1 className="pv-page-title">{title}</h1>
      {intro && <p className="pv-page-intro">{intro}</p>}
    </section>
  );
}
