"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DataTable, Td, Th } from "@/components/data-table";
import { EditEmailForm } from "@/components/edit-email-form";
import { EditUserNameForm } from "@/components/edit-user-name-form";
import { ResetPasswordForm } from "@/components/reset-password-form";
import { ToggleUserStatusForm } from "@/components/toggle-user-status-form";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { etiquetaEstado, etiquetaRol } from "@/lib/etiquetas";

export type UsuarioTablaAdmin = {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
  estado: "ACTIVO" | "INACTIVO";
};

/**
 * Tabla filtrable compartida por `/admin/usuarios` y `/admin/tutores`.
 * Permite buscar en vivo por nombre o correo sin alterar las consultas de
 * servidor ni los filtros por rol en URL.
 */
export function AdminUsersTable({
  usuarios,
  mostrarColumnaRol = false,
  usuarioActualId,
  mensajeVacio,
  placeholderBusqueda = "Buscar por nombre o correo...",
}: {
  usuarios: UsuarioTablaAdmin[];
  mostrarColumnaRol?: boolean;
  usuarioActualId?: string;
  mensajeVacio: string;
  placeholderBusqueda?: string;
}) {
  const [busqueda, setBusqueda] = useState("");

  const usuariosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return usuarios;

    return usuarios.filter((u) => {
      const nombreCompleto = `${u.nombre} ${u.apellido}`.toLowerCase();
      return nombreCompleto.includes(q) || u.email.toLowerCase().includes(q);
    });
  }, [usuarios, busqueda]);

  const colSpan = mostrarColumnaRol ? 5 : 4;

  return (
    <div className="space-y-4">
      {usuarios.length > 0 && (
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
              placeholder={placeholderBusqueda}
              aria-label={placeholderBusqueda}
              className="pl-9"
            />
          </div>
          {busqueda.trim() !== "" && (
            <p className="text-xs text-muted-foreground">
              Mostrando {usuariosFiltrados.length} de {usuarios.length}
            </p>
          )}
        </div>
      )}

      <DataTable anchoMinimo={mostrarColumnaRol ? "44rem" : "36rem"}>
        <thead>
          <tr className="border-b border-border/60 bg-muted/40">
            <Th primera>Nombre</Th>
            <Th>Email</Th>
            {mostrarColumnaRol && <Th>Rol</Th>}
            <Th>Estado</Th>
            <Th ultima>Acciones</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {usuariosFiltrados.length === 0 && (
            <tr>
              <Td colSpan={colSpan} className="py-8 text-center text-muted-foreground">
                {busqueda.trim() !== ""
                  ? `No hay coincidencias para “${busqueda.trim()}”.`
                  : mensajeVacio}
              </Td>
            </tr>
          )}
          {usuariosFiltrados.map((usuario) => (
            <tr key={usuario.id} className="transition-colors hover:bg-muted/30">
              <Td primera className="min-w-[10rem] font-medium text-foreground">
                {usuario.nombre} {usuario.apellido}
              </Td>
              <Td className="min-w-[13rem] break-all font-mono text-xs text-muted-foreground">
                {usuario.email}
              </Td>
              {mostrarColumnaRol && (
                <Td>
                  <Badge
                    variant={usuario.rol === "ADMINISTRADOR" ? "default" : "outline"}
                    className="text-xs font-semibold"
                  >
                    {etiquetaRol(usuario.rol)}
                  </Badge>
                </Td>
              )}
              <Td>
                <Badge
                  variant={usuario.estado === "ACTIVO" ? "success" : "secondary"}
                  className="text-xs font-semibold"
                >
                  {etiquetaEstado(usuario.estado)}
                </Badge>
              </Td>
              <Td ultima>
                <div className="flex flex-wrap items-center gap-2">
                  <EditUserNameForm
                    usuarioId={usuario.id}
                    nombreActual={usuario.nombre}
                    apellidoActual={usuario.apellido}
                  />
                  <EditEmailForm usuarioId={usuario.id} emailActual={usuario.email} />
                  <ResetPasswordForm usuarioId={usuario.id} />
                  {usuarioActualId && usuario.id !== usuarioActualId && (
                    <ToggleUserStatusForm usuarioId={usuario.id} estadoActual={usuario.estado} />
                  )}
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </DataTable>
    </div>
  );
}
