export default function TutorCursoLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Cargando taller del curso"
      className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="h-48 animate-pulse rounded-2xl border border-border/60 bg-card/80 motion-reduce:animate-none" />
      <div className="flex gap-2">
        <div className="h-11 w-36 animate-pulse rounded-2xl bg-card/70 motion-reduce:animate-none" />
        <div className="h-11 w-32 animate-pulse rounded-2xl bg-card/70 motion-reduce:animate-none" />
        <div className="h-11 w-36 animate-pulse rounded-2xl bg-card/70 motion-reduce:animate-none" />
      </div>
      <div className="space-y-4">
        <div className="h-28 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-28 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-28 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
      </div>
    </main>
  );
}
