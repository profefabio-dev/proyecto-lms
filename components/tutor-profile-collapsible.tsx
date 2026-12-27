"use client";

import { useState } from "react";
import {
  Award,
  BookOpenCheck,
  Briefcase,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  GraduationCap,
  Heart,
  Quote,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, iniciales } from "@/components/ui/avatar";
import {
  etiquetaCategoriaLogro,
  etiquetaPlataformaRed,
  perfilTieneAlgunDato,
  type PerfilTutorDatos,
} from "@/lib/perfil-tutor";
import { cn } from "@/lib/utils";

/**
 * US33 (27/12/2026) — Tarjeta del perfil y hoja de vida del docente para el
 * Estudiante.
 *
 * **Decisión explícita del docente:** nace **siempre contraída** para no
 * quitarle protagonismo ni espacio al temario del curso; el estudiante decide
 * si la despliega para conocer a su profesor, sus logros, su trayectoria y sus
 * hobbies. Nunca muestra correo ni teléfono personal.
 */
export function TutorProfileCollapsible({
  nombre,
  apellido,
  perfil,
  modoVistaPrevia = false,
}: {
  nombre: string;
  apellido: string;
  perfil: PerfilTutorDatos;
  modoVistaPrevia?: boolean;
}) {
  const [abierto, setAbierto] = useState(false);

  const nombreCompleto = `${nombre} ${apellido}`.trim();
  const tieneDatos = perfilTieneAlgunDato(perfil);

  if (!modoVistaPrevia && (!perfil.visibleParaEstudiantes || !tieneDatos)) {
    return (
      <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
        <GraduationCap className="size-4 text-primary/80" aria-hidden="true" />
        Prof. {nombreCompleto}
      </p>
    );
  }

  return (
    <div className="mt-2 space-y-3">
      {/* Píldora compacta — siempre contraída al entrar al curso */}
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        className={cn(
          "group inline-flex max-w-full items-center gap-2.5 rounded-2xl border px-3 py-1.5 text-left transition-colors",
          abierto
            ? "border-primary/50 bg-primary/10 text-foreground"
            : "border-border/80 bg-card/80 text-foreground hover:border-primary/40 hover:bg-muted/40"
        )}
      >
        {perfil.fotoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={perfil.fotoUrl}
            alt={`Foto de Prof. ${nombreCompleto}`}
            className="size-8 shrink-0 rounded-full border border-border/80 object-cover"
          />
        ) : (
          <Avatar className="size-8 shrink-0">
            <AvatarFallback className="text-xs">{iniciales(nombre, apellido)}</AvatarFallback>
          </Avatar>
        )}

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-foreground">Prof. {nombreCompleto}</p>
          {perfil.titular && (
            <p className="truncate text-[11px] text-muted-foreground">{perfil.titular}</p>
          )}
        </div>

        <span className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-bold text-primary">
          {abierto ? "Ocultar perfil" : "Conoce a tu profesor"}
          {abierto ? (
            <ChevronUp className="size-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="size-3.5" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* Panel desplegable (solo se renderiza cuando el estudiante decide abrirlo) */}
      {abierto && (
        <section
          aria-label={`Perfil de Prof. ${nombreCompleto}`}
          className="animate-fade-up space-y-5 rounded-3xl border border-primary/30 bg-card p-5 shadow-sm sm:p-6"
        >
          {!tieneDatos && modoVistaPrevia && (
            <p className="rounded-2xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
              Aún no has agregado información. Empieza llenando cualquier campo a la izquierda para
              ver aquí cómo lo descubrirán tus estudiantes.
            </p>
          )}

          {/* Cabecera del perfil + mensaje motivador */}
          {tieneDatos && (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {perfil.fotoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={perfil.fotoUrl}
                  alt={`Foto de Prof. ${nombreCompleto}`}
                  className="size-20 shrink-0 rounded-2xl border-2 border-primary/30 object-cover shadow-xs sm:size-24"
                />
              ) : (
                <div className="flex size-20 shrink-0 items-center justify-center rounded-2xl border-2 border-primary/30 bg-primary/10 font-heading text-2xl font-extrabold text-primary sm:size-24">
                  {iniciales(nombre, apellido)}
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-2">
                <div>
                  <h2 className="font-heading text-xl font-extrabold text-foreground">
                    Prof. {nombreCompleto}
                  </h2>
                  {perfil.titular && (
                    <p className="text-sm font-medium text-primary">{perfil.titular}</p>
                  )}
                </div>

                {perfil.mensajeMotivador && (
                  <blockquote className="flex items-start gap-2.5 rounded-2xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-sm italic text-foreground">
                    <Quote
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>«{perfil.mensajeMotivador}»</span>
                  </blockquote>
                )}

                {perfil.biografia && (
                  <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
                    {perfil.biografia}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Secciones estructuradas: solo se muestran las que tienen contenido */}
          <div className="grid gap-4 md:grid-cols-2">
            {perfil.formacion.length > 0 && (
              <div className="space-y-2.5 rounded-2xl border border-border/70 bg-muted/20 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-foreground uppercase">
                  <GraduationCap className="size-4 text-primary" aria-hidden="true" />
                  Títulos y formación académica
                </h3>
                <ul className="space-y-2 text-xs">
                  {perfil.formacion.map((item, idx) => (
                    <li
                      key={`${item.titulo}-${idx}`}
                      className="border-l-2 border-primary/40 pl-2.5"
                    >
                      <p className="font-bold text-foreground">{item.titulo}</p>
                      <p className="text-muted-foreground">
                        {item.institucion}
                        {item.anio ? ` · ${item.anio}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {perfil.capacitaciones.length > 0 && (
              <div className="space-y-2.5 rounded-2xl border border-border/70 bg-muted/20 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-foreground uppercase">
                  <BookOpenCheck className="size-4 text-primary" aria-hidden="true" />
                  Capacitaciones y certificaciones
                </h3>
                <ul className="space-y-2 text-xs">
                  {perfil.capacitaciones.map((item, idx) => (
                    <li
                      key={`${item.nombre}-${idx}`}
                      className="border-l-2 border-primary/40 pl-2.5"
                    >
                      <p className="font-bold text-foreground">{item.nombre}</p>
                      <p className="text-muted-foreground">
                        {item.entidad}
                        {item.anio ? ` · ${item.anio}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {perfil.experiencia.length > 0 && (
              <div className="space-y-2.5 rounded-2xl border border-border/70 bg-muted/20 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-foreground uppercase">
                  <Briefcase className="size-4 text-primary" aria-hidden="true" />
                  Trayectoria y lugares de trabajo
                </h3>
                <ul className="space-y-2.5 text-xs">
                  {perfil.experiencia.map((item, idx) => (
                    <li
                      key={`${item.lugar}-${idx}`}
                      className="border-l-2 border-primary/40 pl-2.5"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="font-bold text-foreground">{item.cargo}</p>
                        {item.actual && (
                          <Badge variant="success" className="px-1.5 py-0 text-[10px]">
                            Actual
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground">
                        {item.lugar}
                        {item.periodo ? ` · ${item.periodo}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {perfil.logros.length > 0 && (
              <div className="space-y-2.5 rounded-2xl border border-border/70 bg-muted/20 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-foreground uppercase">
                  <Trophy className="size-4 text-duo-gold" aria-hidden="true" />
                  Logros, alcances e insignias
                </h3>
                <ul className="space-y-2.5 text-xs">
                  {perfil.logros.map((item, idx) => (
                    <li
                      key={`${item.titulo}-${idx}`}
                      className="rounded-xl border border-border/60 bg-card/80 p-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <p className="inline-flex items-center gap-1.5 font-bold text-foreground">
                          <Award className="size-3.5 text-duo-gold" aria-hidden="true" />
                          {item.titulo}
                        </p>
                        <Badge variant="secondary" className="text-[10px]">
                          {etiquetaCategoriaLogro(item.categoria)}
                        </Badge>
                      </div>
                      {item.descripcion && (
                        <p className="mt-1 text-muted-foreground">{item.descripcion}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Intereses / hobbies y redes educativas */}
          {(perfil.intereses.length > 0 || perfil.redesSociales.length > 0) && (
            <div className="flex flex-col gap-4 border-t border-border/60 pt-4 sm:flex-row sm:items-start sm:justify-between">
              {perfil.intereses.length > 0 && (
                <div className="space-y-2">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    <Heart className="size-3.5 text-primary" aria-hidden="true" />
                    Intereses, hobbies y gustos
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {perfil.intereses.map((interes) => (
                      <span
                        key={interes}
                        className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/8 px-2.5 py-1 text-xs font-semibold text-foreground"
                      >
                        <Sparkles className="size-3 text-primary" aria-hidden="true" />
                        {interes}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {perfil.redesSociales.length > 0 && (
                <div className="space-y-2 sm:text-right">
                  <h3 className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    <Globe className="size-3.5 text-primary" aria-hidden="true" />
                    Redes y enlaces
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {perfil.redesSociales.map((red, idx) => (
                      <a
                        key={`${red.url}-${idx}`}
                        href={red.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <span>{red.etiqueta || etiquetaPlataformaRed(red.plataforma)}</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
