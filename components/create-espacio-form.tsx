"use client";

import { useActionState, useState } from "react";
import { Building2, Check, CheckCircle2, Copy, Plus } from "lucide-react";
import { crearEspacio } from "@/lib/actions/create-espacio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";

type EstadoAccion =
  | { success: true; passwordTemporal: string }
  | { success: false; error: string }
  | null;

async function accionInicial(_prevState: EstadoAccion, formData: FormData) {
  return crearEspacio(formData);
}

const valoresIniciales = {
  nombreEspacio: "",
  nombre: "",
  apellido: "",
  email: "",
};

function EspacioFormBody({
  onCerrar,
  onCrearOtro,
}: {
  onCerrar: () => void;
  onCrearOtro: () => void;
}) {
  const [estado, formAction, isPending] = useActionState(accionInicial, null);
  const [valores, setValores] = useState(valoresIniciales);
  const [copiado, setCopiado] = useState(false);

  const copiarPassword = async (password: string) => {
    try {
      await navigator.clipboard.writeText(password);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    }
  };

  if (estado?.success) {
    return (
      <div className="space-y-5 py-1">
        <div className="space-y-3 rounded-2xl border border-success-border bg-success-soft p-4">
          <div className="flex items-center gap-2 font-heading text-base font-semibold text-success">
            <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
            <h3>Espacio creado exitosamente</h3>
          </div>
          <p className="text-sm text-foreground/80">
            Se creó el espacio junto con su Administrador principal. Copia y comparte su contraseña
            temporal de acceso:
          </p>
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-background px-3.5 py-2.5">
            <code className="font-mono text-sm font-bold tracking-wider text-foreground">
              {estado.passwordTemporal}
            </code>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => copiarPassword(estado.passwordTemporal)}
              className="shrink-0 gap-1.5"
            >
              {copiado ? (
                <>
                  <Check className="size-3.5 text-success" />
                  <span className="font-semibold text-success">¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copiar</span>
                </>
              )}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Esta contraseña se muestra una sola vez.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onCrearOtro}>
            Crear otro espacio
          </Button>
          <Button type="button" onClick={onCerrar}>
            Listo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="nombreEspacio">Nombre del espacio (docente o institución)</Label>
        <Input
          id="nombreEspacio"
          name="nombreEspacio"
          required
          value={valores.nombreEspacio}
          onChange={(e) => setValores((prev) => ({ ...prev, nombreEspacio: e.target.value }))}
          placeholder="Ej. Colegio San José o Prof. Ana Gómez"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre del Administrador</Label>
          <Input
            id="nombre"
            name="nombre"
            required
            value={valores.nombre}
            onChange={(e) => setValores((prev) => ({ ...prev, nombre: e.target.value }))}
            placeholder="Ej. Ana"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="apellido">Apellido del Administrador</Label>
          <Input
            id="apellido"
            name="apellido"
            required
            value={valores.apellido}
            onChange={(e) => setValores((prev) => ({ ...prev, apellido: e.target.value }))}
            placeholder="Ej. Gómez"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Correo electrónico del Administrador</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          value={valores.email}
          onChange={(e) => setValores((prev) => ({ ...prev, email: e.target.value }))}
          placeholder="admin@colegio.edu.co"
        />
      </div>

      {estado && !estado.success && (
        <p className="text-sm text-destructive" role="alert">
          {estado.error}
        </p>
      )}

      <div className="flex items-center justify-end gap-3 pt-3">
        <DialogClose
          render={
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          }
        />
        <Button type="submit" disabled={isPending} className="gap-1.5">
          <Building2 className="size-4" aria-hidden="true" />
          {isPending ? "Creando..." : "Crear espacio"}
        </Button>
      </div>
    </form>
  );
}

/**
 * OP07: la creación de espacios vive en una ventana modal (Dialog) disparada
 * desde PageHeader, para que la pantalla de Super Administrador abra mostrando
 * los indicadores y el listado de espacios.
 */
export function CreateEspacioForm() {
  const [abierto, setAbierto] = useState(false);
  const [sesionKey, setSesionKey] = useState(0);

  const manejarOpenChange = (nuevoEstado: boolean) => {
    setAbierto(nuevoEstado);
    if (!nuevoEstado) {
      setSesionKey((k) => k + 1);
    }
  };

  return (
    <Dialog open={abierto} onOpenChange={manejarOpenChange}>
      <DialogTrigger
        render={
          <Button type="button" className="gap-1.5 font-semibold">
            <Plus className="size-4" aria-hidden="true" />
            Nuevo espacio
          </Button>
        }
      />

      <DialogContent
        titulo="Crear nuevo espacio"
        descripcion="Registra una institución o docente independiente junto con su primer Administrador."
      >
        <EspacioFormBody
          key={sesionKey}
          onCerrar={() => manejarOpenChange(false)}
          onCrearOtro={() => setSesionKey((k) => k + 1)}
        />
      </DialogContent>
    </Dialog>
  );
}
