export default function EstudianteCursoLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Cargando temario del curso"
      className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="h-44 animate-pulse rounded-3xl border border-border/60 bg-card/80 motion-reduce:animate-none" />
      <div className="space-y-4">
        <div className="h-32 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-32 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
        <div className="h-32 animate-pulse rounded-2xl border border-border/60 bg-card/70 motion-reduce:animate-none" />
      </div>
    </main>
  );
}
