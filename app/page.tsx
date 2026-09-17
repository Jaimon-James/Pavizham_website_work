export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-dark">
        Pavizham
      </span>
      <h1 className="text-4xl font-extrabold text-ink">
        Scaffold ready — sections land in the next phases.
      </h1>
      <p className="max-w-md text-ink-soft">
        Theme tokens, fonts and lib/content.ts are wired up. See
        docs/design-reference.html for the approved visual reference.
      </p>
    </main>
  );
}
