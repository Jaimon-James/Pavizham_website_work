export type PouchColor = "green" | "red" | "purple" | "gold";

const gradients: Record<PouchColor, string> = {
  green: "linear-gradient(160deg,#3E8A4F,#245430)",
  red: "linear-gradient(160deg,#C9532F,#8C321B)",
  purple: "linear-gradient(160deg,#7C5AA6,#4E3670)",
  gold: "linear-gradient(160deg,#D9AE3F,#A67A1F)",
};

const sizes = {
  default: { box: 150, height: 190, seal: 44, sealFont: 20 },
  accent: { box: 120, height: 150, seal: 44, sealFont: 20 },
  card: { box: 96, height: 122, seal: 32, sealFont: 14 },
} as const;

// Illustrated placeholder "pouch" used across the hero and product grid until
// real product photography is available. Swap a usage site for a photo by
// replacing <Pouch ... /> with next/image — everything around it (stacking,
// rotation, positioning) is handled by the caller, not this component.
export default function Pouch({
  color,
  seal,
  size = "default",
  className = "",
}: {
  color: PouchColor;
  seal: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const dims = sizes[size];
  return (
    <div
      className={`relative shadow-[0_24px_48px_-28px_rgba(30,42,24,0.4)] ${className}`}
      style={{
        width: dims.box,
        height: dims.height,
        background: gradients[color],
        borderRadius: "14px 14px 8px 8px",
        clipPath: "polygon(14% 0%,86% 0%,100% 10%,100% 100%,0% 100%,0% 10%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[14%] -translate-x-1/2 rounded-[10px] bg-white/20"
        style={{ width: "58%", height: "26%" }}
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center rounded-full bg-surface font-display font-black text-brand shadow-[0_6px_14px_-8px_rgba(0,0,0,0.4)]"
        style={{ bottom: "16%", width: dims.seal, height: dims.seal, fontSize: dims.sealFont }}
      >
        {seal}
      </div>
    </div>
  );
}
