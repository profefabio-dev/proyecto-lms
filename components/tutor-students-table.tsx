"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AssignGroupToStudent } from "@/components/assign-group-to-student";
import { DataTable, Td, Th } from "@/components/data-table";
import { EditEmailForm } from "@/components/edit-email-form";
import { EditUserNameForm } from "@/components/edit-user-name-form";
import { ResetPasswordForm } from "@/components/reset-password-form";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { etiquetaEstado } from "@/lib/etiquetas";

export type EstudianteTablaTutor = {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  estado: string;
  grupoId: string | null;
};

/**
 * Tabla filtrable de estudiantes del Tutor (`/tutor/estudiantes`).
 * Reutiliza `DataTable` para mantener consistencia con Admin y Superadmin
 * e incluye búsqueda instantánea por nombre o correo.
 */
export function TutorStudentsTable({
  estudiantes,
  grupos,
  mensajeVacio,
}: {
  estudiantes: EstudianteTablaTutor[];
  grupos: { id: string; nombre: string }[];
  mensajeVacio: string;
}) {
  const [busqueda, setBusqueda] = useState("");

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return estudiantes;

    return estudiantes.filter((e) => {
      const nombreCompleto = `${e.nombre} ${e.apellido}`.toLowerCase();
      return nombreCompleto.includes(q) || e.email.toLowerCase().includes(q);
    });
  }, [estudiantes, busqueda]);

  return (
    <div className="space-y-4">
      {estudiantes.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar estudiante por nombre o correo..."
              aria-label="Buscar estudiante por nombre o correo"
              className="pl-9"
            />
          </div>
          {busqueda.trim() !== "" && (
            <p className="text-xs text-muted-foreground">
              Mostrando {filtrados.length} de {estudiantes.length}
            </p>
          )}
        </div>
      )}

      <DataTable anchoMinimo="44rem">
        <thead>
          <tr className="border-b border-border/60 bg-muted/40">
            <Th primera>Nombre</Th>
            <Th>Email Institucional</Th>
            <Th>Estado</Th>
            <Th>Acciones</Th>
            <Th ultima>Grupo</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {filtrados.length === 0 && (
            <tr>
              <Td colSpan={5} className="py-8 text-center text-muted-foreground">
                {busqueda.trim() !== ""
                  ? `No hay coincidencias para “${busqueda.trim()}”.`
                  : mensajeVacio}
              </Td>
            </tr>
          )}
          {filtrados.map((estudiante) => (
            <tr key={estudiante.id} className="transition-colors hover:bg-muted/30">
              <Td primera className="min-w-[10rem] font-medium text-foreground">
                {estudiante.nombre} {estudiante.apellido}
              </Td>
              <Td className="min-w-[13rem] break-all font-mono text-xs text-muted-foreground">
                {estudiante.email}
              </Td>
              <Td>
                <Badge
                  variant={estudiante.estado === "ACTIVO" ? "success" : "secondary"}
                  className="text-xs font-semibold"
                >
                  {etiquetaEstado(estudiante.estado)}
                </Badge>
              </Td>
              <Td>
                <div className="flex flex-wrap items-center gap-2">
                  <EditUserNameForm
                    usuarioId={estudiante.id}
                    nombreActual={estudiante.nombre}
                    apellidoActual={estudiante.apellido}
                  />
                  <EditEmailForm usuarioId={estudiante.id} emailActual={estudiante.email} />
                  <ResetPasswordForm usuarioId={estudiante.id} />
                </div>
              </Td>
              <Td ultima>
                <AssignGroupToStudent
                  userId={estudiante.id}
                  grupoIdActual={estudiante.grupoId}
                  grupos={grupos}
                />
              </Td>
            </tr>
          ))}
        </tbody>
      </DataTable>
    </div>
  );
}
