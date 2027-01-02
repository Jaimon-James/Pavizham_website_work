import { commitmentsContent, type Commitment } from "@/lib/content";
import Reveal from "./Reveal";

const icons: Record<Commitment["icon"], React.ReactNode> = {
  purity: (
    <path
      d="M4 20c8-1 12-6 12-14 0 0-11 0-12 12 0 1 0 2 0 2zM4 20c2-4 5-7 12-9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  wellness: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  community: (
    <path
      d="M12 20s-7-4.6-9-9.2C1.6 7 3.6 4 7 4c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.4 0 5.4 3 4 6.8-2 4.6-9 9.2-9 9.2z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

// "Our promise": the commitments as ruled rows on a dark green band.
export default function Commitments({ title }: { title: string }) {
  return (
    <section id="promise" className="pv-band pv-on-dark scroll-mt-24" aria-labelledby="promise-title">
      <h2 id="promise-title" className="pv-section-title">
        {title}
      </h2>
      <ul className="pv-promise-list">
        {commitmentsContent.map((item) => (
          <li key={item.id}>
            <Reveal className="pv-promise-item">
              <span className="pv-promise-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  {icons[item.icon]}
                </svg>
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
