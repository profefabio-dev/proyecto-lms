export default function TutorLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Cargando panel del docente"
      className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="h-44 animate-pulse rounded-3xl border border-border/60 bg-card/80 motion-reduce:animate-none" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-24 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-24 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-24 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className="h-72 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-72 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-72 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
      </div>
    </main>
  );
}
