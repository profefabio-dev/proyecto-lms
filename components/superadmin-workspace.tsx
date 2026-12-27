"use client";

import { useState, type ReactNode } from "react";
import { Building2, Flag, Inbox, Palette, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DataTable, Td, Th } from "@/components/data-table";
import { ToggleEspacioStatusForm } from "@/components/toggle-espacio-status-form";
import { ResetEspacioAdminPasswordForm } from "@/components/reset-espacio-admin-password-form";
import { AppearancePanel } from "@/components/theme-toggle";
import { etiquetaEstado } from "@/lib/etiquetas";
import { terminoParaComparar } from "@/lib/glosario";
import { cn } from "@/lib/utils";

export type SuperAdminEspacioRow = {
  id: string;
  nombre: string;
  estado: "ACTIVO" | "INACTIVO";
  administradorPrincipal: { id: string; nombre: string; apellido: string } | null;
  tutores: { id: string; nombre: string; apellido: string; email: string }[];
  cantidadTutores: number;
  cantidadEstudiantes: number;
  cantidadCursos: number;
};

type TabSuperAdmin = "espacios" | "revisar" | "reportados" | "apariencia";
type FiltroEstadoEspacio = "todos" | "ACTIVO" | "INACTIVO";

/**
 * US75 — Espacio de trabajo organizado por pestañas para el Super Administrador.
 *
 * Reemplaza el desplazamiento vertical largo de `/superadmin` por cuatro vistas
 * claras (*Espacios · Por revisar · Reportados · Apariencia*), suma búsqueda y
 * filtro de estado en el listado de espacios (plegando tildes y `ñ`, Regla 21)
 * e integra el selector visual global de la plataforma directamente en el rol.
 */
export function SuperAdminWorkspace({
  espacios,
  totalPorRevisar,
  totalReportados,
  panelPorRevisar,
  panelReportados,
}: {
  espacios: SuperAdminEspacioRow[];
  totalPorRevisar: number;
  totalReportados: number;
  panelPorRevisar: ReactNode;
  panelReportados: ReactNode;
}) {
  const [tab, setTab] = useState<TabSuperAdmin>("espacios");
  const [filtroEstado, setFiltroEstado] = useState<FiltroEstadoEspacio>("todos");
  const [busqueda, setBusqueda] = useState("");

  const aguja = terminoParaComparar(busqueda);
  const espaciosFiltrados = espacios.filter((espacio) => {
    if (filtroEstado !== "todos" && espacio.estado !== filtroEstado) return false;
    if (aguja.length === 0) return true;

    const bolsa = terminoParaComparar(
      [
        espacio.nombre,
        espacio.administradorPrincipal
          ? `${espacio.administradorPrincipal.nombre} ${espacio.administradorPrincipal.apellido}`
          : "",
        ...espacio.tutores.map((t) => `${t.nombre} ${t.apellido} ${t.email}`),
      ].join(" ")
    );
    return bolsa.includes(aguja);
  });

  const activosCount = espacios.filter((e) => e.estado === "ACTIVO").length;
  const inactivosCount = espacios.length - activosCount;

  const tabs: {
    id: TabSuperAdmin;
    etiqueta: string;
    icono: typeof Building2;
    contador?: number;
    varianteBadge?: "outline" | "warning" | "destructive";
  }[] = [
    {
      id: "espacios",
      etiqueta: "Espacios registrados",
      icono: Building2,
      contador: espacios.length,
      varianteBadge: "outline",
    },
    {
      id: "revisar",
      etiqueta: "Cursos por revisar",
      icono: Inbox,
      contador: totalPorRevisar,
      varianteBadge: totalPorRevisar > 0 ? "warning" : "outline",
    },
    {
      id: "reportados",
      etiqueta: "Reportados",
      icono: Flag,
      contador: totalReportados,
      varianteBadge: totalReportados > 0 ? "destructive" : "outline",
    },
    {
      id: "apariencia",
      etiqueta: "Apariencia",
      icono: Palette,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Navegación por pestañas del Super Administrador */}
      <div
        role="tablist"
        aria-label="Secciones del panel de Super Administrador"
        className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-border/80 bg-card/80 p-1.5"
      >
        {tabs.map((item) => {
          const Icono = item.icono;
          const activo = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activo}
              onClick={() => setTab(item.id)}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-bold transition-colors sm:text-sm",
                activo
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <Icono className="size-4 shrink-0" aria-hidden="true" />
              <span>{item.etiqueta}</span>
              {item.contador !== undefined && (
                <Badge
                  variant={activo ? "secondary" : (item.varianteBadge ?? "outline")}
                  className="px-1.5 py-0 text-[11px] font-bold"
                >
                  {item.contador}
                </Badge>
              )}
            </button>
          );
        })}
      </div>

      {tab === "espacios" && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar espacios por estado">
              {(
                [
                  { id: "todos", etiqueta: `Todos (${espacios.length})` },
                  { id: "ACTIVO", etiqueta: `Activos (${activosCount})` },
                  ...(inactivosCount > 0
                    ? [{ id: "INACTIVO" as const, etiqueta: `Inactivos (${inactivosCount})` }]
                    : []),
                ] as const
              ).map((opcion) => {
                const activo = filtroEstado === opcion.id;
                return (
                  <button
                    key={opcion.id}
                    type="button"
                    onClick={() => setFiltroEstado(opcion.id)}
                    aria-pressed={activo}
                    className={cn(
                      "min-h-9 rounded-full border px-3 text-xs font-semibold transition-colors",
                      activo
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border/80 bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {opcion.etiqueta}
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-0 sm:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar espacio, administrador o tutor…"
                aria-label="Buscar espacio, administrador o tutor"
                className="h-10 rounded-xl bg-background pr-9 pl-9 text-sm"
              />
              {busqueda.length > 0 && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  aria-label="Limpiar búsqueda de espacios"
                  className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <DataTable anchoMinimo="48rem">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40">
                <Th primera>Nombre</Th>
                <Th>Administrador</Th>
                <Th>Tutores</Th>
                <Th>Estudiantes</Th>
                <Th>Cursos</Th>
                <Th>Estado</Th>
                <Th ultima>Acciones</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {espaciosFiltrados.length === 0 && (
                <tr>
                  <Td colSpan={7} className="py-8 text-center text-muted-foreground">
                    {espacios.length === 0
                      ? "No hay espacios registrados todavía."
                      : "Ningún espacio coincide con el filtro actual."}
                  </Td>
                </tr>
              )}
              {espaciosFiltrados.map((espacio) => (
                <tr key={espacio.id} className="transition-colors hover:bg-muted/30">
                  <Td primera className="min-w-[10rem] font-medium text-foreground">
                    {espacio.nombre}
                  </Td>
                  <Td>
                    {espacio.administradorPrincipal ? (
                      `${espacio.administradorPrincipal.nombre} ${espacio.administradorPrincipal.apellido}`
                    ) : (
                      <span className="text-muted-foreground">Sin administrador</span>
                    )}
                  </Td>
                  <Td className="min-w-[13rem]">
                    {espacio.cantidadTutores === 0 ? (
                      <span className="text-muted-foreground">Ninguno</span>
                    ) : (
                      <ul className="space-y-1.5">
                        {espacio.tutores.map((tutor) => (
                          <li key={tutor.id} className="flex flex-col gap-0.5">
                            <span className="text-foreground">
                              {tutor.nombre} {tutor.apellido}
                            </span>
                            <span className="text-xs text-muted-foreground">{tutor.email}</span>
                            {/* US63: el Super Administrador solo alcanza al Tutor
                                cuando su espacio no tiene Administrador — con
                                Administrador, es él quien se ocupa de los suyos. */}
                            {!espacio.administradorPrincipal && (
                              <ResetEspacioAdminPasswordForm
                                usuarioId={tutor.id}
                                etiquetaRol="Tutor"
                              />
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Td>
                  <Td>{espacio.cantidadEstudiantes}</Td>
                  <Td>{espacio.cantidadCursos}</Td>
                  <Td>
                    <Badge
                      variant={espacio.estado === "ACTIVO" ? "success" : "secondary"}
                      className="text-xs font-semibold"
                    >
                      {etiquetaEstado(espacio.estado)}
                    </Badge>
                  </Td>
                  <Td ultima>
                    <div className="flex flex-wrap items-center gap-2">
                      <ToggleEspacioStatusForm
                        espacioId={espacio.id}
                        estadoActual={espacio.estado}
                      />
                      {espacio.administradorPrincipal && (
                        <ResetEspacioAdminPasswordForm
                          usuarioId={espacio.administradorPrincipal.id}
                        />
                      )}
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </DataTable>
        </section>
      )}

      {tab === "revisar" && panelPorRevisar}
      {tab === "reportados" && panelReportados}

      {tab === "apariencia" && (
        <section className="rounded-2xl border border-border/80 bg-card p-6">
          <AppearancePanel tituloAlcance="Super Administrador y plataforma" />
        </section>
      )}
    </div>
  );
}
