import { commitmentsContent, type Commitment } from "@/lib/content";
import Reveal from "./Reveal";

const panelStyles: Record<Commitment["panel"], { bg: string; text: string; body: string; icon: string }> = {
  p1: { bg: "bg-brand", text: "text-on-brand", body: "text-on-brand/85", icon: "bg-white/15" },
  p2: { bg: "bg-gold", text: "text-[#2A2109]", body: "text-[rgba(42,33,9,0.78)]", icon: "bg-black/10" },
  p3: { bg: "bg-terracotta", text: "text-on-brand", body: "text-on-brand/85", icon: "bg-white/15" },
};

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

export default function Commitments() {
  return (
    <section id="commitments">
      {commitmentsContent.map((item) => {
        const style = panelStyles[item.panel];
        return (
          <div key={item.id} className={`flex justify-center px-6 py-[76px] ${style.bg}`}>
            <Reveal className="grid max-w-[820px] grid-cols-[auto_1fr] items-start gap-7">
              <div
                aria-hidden="true"
                className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full ${style.icon}`}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={style.text}>
                  {icons[item.icon]}
                </svg>
              </div>
              <div>
                <h2 className={`text-[clamp(1.8rem,4.2vw,2.6rem)] ${style.text}`}>{item.title}</h2>
                <p className={`mt-3.5 max-w-[56ch] text-base ${style.body}`}>{item.body}</p>
              </div>
            </Reveal>
          </div>
        );
      })}
    </section>
  );
}
