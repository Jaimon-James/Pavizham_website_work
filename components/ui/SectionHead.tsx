export default function SectionHead({
  eyebrow,
  title,
  body,
  className = "",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[640px] text-center ${className}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="text-[clamp(1.9rem,4vw,2.8rem)]">{title}</h2>
      {body && <p className="mt-3.5 text-base text-ink-soft">{body}</p>}
    </div>
  );
}
