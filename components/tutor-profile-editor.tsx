"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import {
  Award,
  BookOpenCheck,
  Briefcase,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  GraduationCap,
  Heart,
  Loader2,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, iniciales } from "@/components/ui/avatar";
import { TutorProfileCollapsible } from "@/components/tutor-profile-collapsible";
import {
  actualizarFotoPerfilTutor,
  guardarPerfilTutor,
  quitarFotoPerfilTutor,
  type ResultadoAccionPerfil,
} from "@/lib/actions/tutor-profile";
import {
  CATEGORIAS_LOGRO,
  MAX_TAMANO_FOTO_PERFIL_BYTES,
  PLATAFORMAS_RED_SOCIAL,
  calcularCompletitudPerfil,
  esTipoFotoPerfilPermitido,
  type CapacitacionItem,
  type CategoriaLogro,
  type ExperienciaItem,
  type FormacionItem,
  type LogroItem,
  type PerfilTutorDatos,
  type PlataformaRedSocial,
  type RedSocialItem,
} from "@/lib/perfil-tutor";

const SUGERENCIAS_INTERESES = [
  "Robótica",
  "Programación",
  "Lectura",
  "Ajedrez",
  "Ciencia",
  "Fotografía",
  "Música",
  "Deporte",
  "Senderismo",
  "Impresión 3D",
  "Café",
  "Cine",
];

/**
 * US33 (27/12/2026) — Panel de edición de Hoja de Vida y Perfil Motivacional
 * del Tutor, con carga de foto bajo parámetros y vista previa en vivo de la
 * tarjeta contraída/desplegable que verán los estudiantes.
 */
export function TutorProfileEditor({
  nombre,
  apellido,
  perfilInicial,
}: {
  nombre: string;
  apellido: string;
  perfilInicial: PerfilTutorDatos;
}) {
  const [fotoUrl, setFotoUrl] = useState<string | null>(perfilInicial.fotoUrl);
  const [titular, setTitular] = useState(perfilInicial.titular ?? "");
  const [mensajeMotivador, setMensajeMotivador] = useState(
    perfilInicial.mensajeMotivador ?? ""
  );
  const [biografia, setBiografia] = useState(perfilInicial.biografia ?? "");
  const [visibleParaEstudiantes, setVisibleParaEstudiantes] = useState(
    perfilInicial.visibleParaEstudiantes
  );

  const [formacion, setFormacion] = useState<FormacionItem[]>(perfilInicial.formacion);
  const [capacitaciones, setCapacitaciones] = useState<CapacitacionItem[]>(
    perfilInicial.capacitaciones
  );
  const [experiencia, setExperiencia] = useState<ExperienciaItem[]>(
    perfilInicial.experiencia
  );
  const [logros, setLogros] = useState<LogroItem[]>(perfilInicial.logros);
  const [intereses, setIntereses] = useState<string[]>(perfilInicial.intereses);
  const [nuevoInteres, setNuevoInteres] = useState("");
  const [redesSociales, setRedesSociales] = useState<RedSocialItem[]>(
    perfilInicial.redesSociales
  );

  // Estado de subida/borrado de foto (independiente para no perder el formulario)
  const [avisoFoto, setAvisoFoto] = useState<ResultadoAccionPerfil | null>(null);
  const [subiendoFoto, startFotoTransition] = useTransition();
  const inputFotoRef = useRef<HTMLInputElement | null>(null);

  const [estadoGuardado, accionGuardar, guardando] = useActionState<
    ResultadoAccionPerfil | null,
    FormData
  >(guardarPerfilTutor, null);

  const perfilEnVivo: PerfilTutorDatos = {
    fotoUrl,
    titular: titular.trim() || null,
    mensajeMotivador: mensajeMotivador.trim() || null,
    biografia: biografia.trim() || null,
    formacion: formacion.filter((f) => f.titulo.trim() && f.institucion.trim()),
    capacitaciones: capacitaciones.filter((c) => c.nombre.trim() && c.entidad.trim()),
    experiencia: experiencia.filter((e) => e.cargo.trim() && e.lugar.trim()),
    logros: logros.filter((l) => l.titulo.trim()),
    intereses,
    redesSociales: redesSociales.filter((r) => r.url.trim()),
    visibleParaEstudiantes,
  };

  const completitud = calcularCompletitudPerfil(perfilEnVivo);

  const manejarSeleccionFoto = (archivo: File | undefined) => {
    if (!archivo) return;
    setAvisoFoto(null);

    if (!esTipoFotoPerfilPermitido(archivo.type)) {
      setAvisoFoto({
        success: false,
        error: "Formato no permitido. Usa una foto JPG, PNG o WEBP.",
      });
      return;
    }

    if (archivo.size > MAX_TAMANO_FOTO_PERFIL_BYTES) {
      setAvisoFoto({
        success: false,
        error: "La imagen supera los 2 MB permitidos. Reduce su peso e intenta de nuevo.",
      });
      return;
    }

    const fd = new FormData();
    fd.set("foto", archivo);

    startFotoTransition(async () => {
      const res = await actualizarFotoPerfilTutor(fd);
      setAvisoFoto(res);
      if (res.success && res.fotoUrl !== undefined) {
        setFotoUrl(res.fotoUrl);
      }
      if (inputFotoRef.current) {
        inputFotoRef.current.value = "";
      }
    });
  };

  const manejarQuitarFoto = () => {
    setAvisoFoto(null);
    startFotoTransition(async () => {
      const res = await quitarFotoPerfilTutor();
      setAvisoFoto(res);
      if (res.success) {
        setFotoUrl(null);
      }
    });
  };

  const agregarInteres = (valor: string) => {
    const limpio = valor.trim().slice(0, 40);
    if (!limpio) return;
    if (intereses.some((i) => i.toLowerCase() === limpio.toLowerCase())) {
      setNuevoInteres("");
      return;
    }
    if (intereses.length >= 20) return;
    setIntereses((prev) => [...prev, limpio]);
    setNuevoInteres("");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_390px] lg:items-start">
      {/* COLUMNA IZQUIERDA: EDITOR */}
      <div className="space-y-6">
        {/* TARJETA DE FOTO DE PERFIL BAJO PARÁMETROS */}
        <Card className="border-t-4 border-t-primary">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                {fotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={fotoUrl}
                    alt={`Foto de ${nombre} ${apellido}`}
                    className="size-20 shrink-0 rounded-2xl border-2 border-primary/30 object-cover shadow-xs"
                  />
                ) : (
                  <Avatar className="size-20 rounded-2xl">
                    <AvatarFallback className="rounded-2xl text-xl">
                      {iniciales(nombre, apellido)}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div className="space-y-1">
                  <h2 className="font-heading text-base font-bold text-foreground">
                    Foto de perfil docente
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Parámetros: <strong>JPG, PNG o WEBP</strong> · Máximo{" "}
                    <strong>2 MB</strong> · Se encuadra automáticamente en formato{" "}
                    <strong>1:1</strong>.
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Es totalmente opcional: si no subes foto se mostrarán tus iniciales limpias.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={inputFotoRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  aria-label="Seleccionar foto de perfil"
                  onChange={(e) => manejarSeleccionFoto(e.target.files?.[0])}
                />
                <Button
                  type="button"
                  size="sm"
                  disabled={subiendoFoto}
                  onClick={() => inputFotoRef.current?.click()}
                  className="min-h-10 gap-1.5 font-semibold"
                >
                  {subiendoFoto ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Camera className="size-4" aria-hidden="true" />
                  )}
                  {fotoUrl ? "Cambiar foto" : "Subir foto"}
                </Button>
                {fotoUrl && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={subiendoFoto}
                    onClick={manejarQuitarFoto}
                    className="min-h-10 gap-1.5 text-xs"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    Quitar
                  </Button>
                )}
              </div>
            </div>

            {avisoFoto && (
              <p
                role={avisoFoto.success ? "status" : "alert"}
                className={
                  avisoFoto.success
                    ? "rounded-xl border border-success-border bg-success-soft px-3 py-2 text-xs font-semibold text-success"
                    : "rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive"
                }
              >
                {avisoFoto.success ? avisoFoto.mensaje : avisoFoto.error}
              </p>
            )}
          </CardContent>
        </Card>

        {/* FORMULARIO PRINCIPAL DE HOJA DE VIDA */}
        <form action={accionGuardar} className="space-y-6">
          <input
            type="hidden"
            name="visibleParaEstudiantes"
            value={visibleParaEstudiantes ? "true" : "false"}
          />
          <input type="hidden" name="formacionJson" value={JSON.stringify(formacion)} />
          <input
            type="hidden"
            name="capacitacionesJson"
            value={JSON.stringify(capacitaciones)}
          />
          <input type="hidden" name="experienciaJson" value={JSON.stringify(experiencia)} />
          <input type="hidden" name="logrosJson" value={JSON.stringify(logros)} />
          <input type="hidden" name="interesesJson" value={JSON.stringify(intereses)} />
          <input type="hidden" name="redesSocialesJson" value={JSON.stringify(redesSociales)} />

          {/* 1. PRESENTACIÓN, MOTIVACIÓN Y VISIBILIDAD */}
          <Card>
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
                  <Sparkles className="size-4 text-primary" aria-hidden="true" />
                  1. Presentación y mensaje motivador
                </h2>
                <button
                  type="button"
                  onClick={() => setVisibleParaEstudiantes((v) => !v)}
                  aria-pressed={visibleParaEstudiantes}
                  className={
                    visibleParaEstudiantes
                      ? "inline-flex items-center gap-1.5 rounded-full border border-success-border bg-success-soft px-3 py-1 text-xs font-bold text-success"
                      : "inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-semibold text-muted-foreground"
                  }
                >
                  {visibleParaEstudiantes ? (
                    <>
                      <Eye className="size-3.5" aria-hidden="true" />
                      Visible para estudiantes (contraído)
                    </>
                  ) : (
                    <>
                      <EyeOff className="size-3.5" aria-hidden="true" />
                      Oculto para estudiantes
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="perfil-titular" className="text-xs font-bold text-foreground">
                  Titular o especialidad
                </label>
                <Input
                  id="perfil-titular"
                  name="titular"
                  maxLength={140}
                  value={titular}
                  onChange={(e) => setTitular(e.target.value)}
                  placeholder="Ej. Licenciado en Tecnología e Informática · Robótica Escolar STEAM"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="perfil-motivador"
                  className="text-xs font-bold text-foreground"
                >
                  Mensaje motivador para tus estudiantes
                </label>
                <Input
                  id="perfil-motivador"
                  name="mensajeMotivador"
                  maxLength={280}
                  value={mensajeMotivador}
                  onChange={(e) => setMensajeMotivador(e.target.value)}
                  placeholder="Ej. Cada pregunta que haces hoy construye tu futuro profesional. ¡Atrévete a crear!"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="perfil-biografia" className="text-xs font-bold text-foreground">
                  Sobre mí / Reseña cercana
                </label>
                <textarea
                  id="perfil-biografia"
                  name="biografia"
                  rows={4}
                  maxLength={1500}
                  value={biografia}
                  onChange={(e) => setBiografia(e.target.value)}
                  placeholder="Cuenta brevemente tu vocación docente, cómo te gusta enseñar y qué pueden esperar tus estudiantes en tus cursos..."
                  className="w-full resize-y rounded-2xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
                />
                <p className="text-[11px] text-muted-foreground">
                  Por privacidad, tu correo electrónico y teléfono nunca se muestran en esta ficha.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 2. TÍTULOS Y FORMACIÓN ACADÉMICA */}
          <Card>
            <CardContent className="space-y-3 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
                  <GraduationCap className="size-4 text-primary" aria-hidden="true" />
                  2. Títulos y formación académica
                </h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={formacion.length >= 12}
                  onClick={() =>
                    setFormacion((prev) => [...prev, { titulo: "", institucion: "", anio: "" }])
                  }
                  className="gap-1 text-xs"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  Agregar título
                </Button>
              </div>

              {formacion.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Agrega tus títulos universitarios, especializaciones o maestrías.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {formacion.map((item, idx) => (
                    <div
                      key={`form-${idx}`}
                      className="grid gap-2 rounded-2xl border border-border/70 bg-muted/20 p-3 sm:grid-cols-[1fr_1fr_92px_auto]"
                    >
                      <Input
                        value={item.titulo}
                        onChange={(e) =>
                          setFormacion((prev) =>
                            prev.map((f, i) => (i === idx ? { ...f, titulo: e.target.value } : f))
                          )
                        }
                        placeholder="Título obtenido"
                        aria-label={`Título ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Input
                        value={item.institucion}
                        onChange={(e) =>
                          setFormacion((prev) =>
                            prev.map((f, i) =>
                              i === idx ? { ...f, institucion: e.target.value } : f
                            )
                          )
                        }
                        placeholder="Universidad o institución"
                        aria-label={`Institución ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Input
                        value={item.anio ?? ""}
                        onChange={(e) =>
                          setFormacion((prev) =>
                            prev.map((f, i) => (i === idx ? { ...f, anio: e.target.value } : f))
                          )
                        }
                        placeholder="Año"
                        aria-label={`Año ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        aria-label={`Quitar título ${idx + 1}`}
                        onClick={() => setFormacion((prev) => prev.filter((_, i) => i !== idx))}
                        className="size-9 p-0 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* 3. CAPACITACIONES Y CERTIFICACIONES */}
          <Card>
            <CardContent className="space-y-3 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
                  <BookOpenCheck className="size-4 text-primary" aria-hidden="true" />
                  3. Capacitaciones y certificaciones
                </h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={capacitaciones.length >= 15}
                  onClick={() =>
                    setCapacitaciones((prev) => [...prev, { nombre: "", entidad: "", anio: "" }])
                  }
                  className="gap-1 text-xs"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  Agregar capacitación
                </Button>
              </div>

              {capacitaciones.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Diplomados, cursos, certificaciones STEAM o talleres que respaldan tu enseñanza.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {capacitaciones.map((item, idx) => (
                    <div
                      key={`cap-${idx}`}
                      className="grid gap-2 rounded-2xl border border-border/70 bg-muted/20 p-3 sm:grid-cols-[1fr_1fr_92px_auto]"
                    >
                      <Input
                        value={item.nombre}
                        onChange={(e) =>
                          setCapacitaciones((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, nombre: e.target.value } : c))
                          )
                        }
                        placeholder="Curso o certificación"
                        aria-label={`Capacitación ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Input
                        value={item.entidad}
                        onChange={(e) =>
                          setCapacitaciones((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, entidad: e.target.value } : c))
                          )
                        }
                        placeholder="Entidad (SENA, MEN, Platzi...)"
                        aria-label={`Entidad ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Input
                        value={item.anio ?? ""}
                        onChange={(e) =>
                          setCapacitaciones((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, anio: e.target.value } : c))
                          )
                        }
                        placeholder="Año"
                        aria-label={`Año capacitación ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        aria-label={`Quitar capacitación ${idx + 1}`}
                        onClick={() =>
                          setCapacitaciones((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="size-9 p-0 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* 4. LUGARES DONDE TRABAJA O HA TRABAJADO */}
          <Card>
            <CardContent className="space-y-3 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
                  <Briefcase className="size-4 text-primary" aria-hidden="true" />
                  4. Lugares donde trabajas o has trabajado
                </h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={experiencia.length >= 12}
                  onClick={() =>
                    setExperiencia((prev) => [
                      ...prev,
                      { cargo: "", lugar: "", periodo: "", actual: false },
                    ])
                  }
                  className="gap-1 text-xs"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  Agregar experiencia
                </Button>
              </div>

              {experiencia.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Colegios, universidades, laboratorios o proyectos donde ejerces o has ejercido.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {experiencia.map((item, idx) => (
                    <div
                      key={`exp-${idx}`}
                      className="space-y-2 rounded-2xl border border-border/70 bg-muted/20 p-3"
                    >
                      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_130px_auto]">
                        <Input
                          value={item.cargo}
                          onChange={(e) =>
                            setExperiencia((prev) =>
                              prev.map((x, i) => (i === idx ? { ...x, cargo: e.target.value } : x))
                            )
                          }
                          placeholder="Cargo o rol"
                          aria-label={`Cargo ${idx + 1}`}
                          className="h-9 text-xs"
                        />
                        <Input
                          value={item.lugar}
                          onChange={(e) =>
                            setExperiencia((prev) =>
                              prev.map((x, i) => (i === idx ? { ...x, lugar: e.target.value } : x))
                            )
                          }
                          placeholder="Colegio o institución"
                          aria-label={`Lugar ${idx + 1}`}
                          className="h-9 text-xs"
                        />
                        <Input
                          value={item.periodo ?? ""}
                          onChange={(e) =>
                            setExperiencia((prev) =>
                              prev.map((x, i) =>
                                i === idx ? { ...x, periodo: e.target.value } : x
                              )
                            )
                          }
                          placeholder="2021 - Actual"
                          aria-label={`Periodo ${idx + 1}`}
                          className="h-9 text-xs"
                        />
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          aria-label={`Quitar experiencia ${idx + 1}`}
                          onClick={() =>
                            setExperiencia((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="size-9 p-0 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
                        <input
                          type="checkbox"
                          checked={item.actual === true}
                          onChange={(e) =>
                            setExperiencia((prev) =>
                              prev.map((x, i) =>
                                i === idx ? { ...x, actual: e.target.checked } : x
                              )
                            )
                          }
                          className="size-3.5 accent-primary"
                        />
                        Trabajo aquí actualmente
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* 5. LOGROS, ALCANCES E INSIGNIAS */}
          <Card>
            <CardContent className="space-y-3 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
                  <Trophy className="size-4 text-duo-gold" aria-hidden="true" />
                  5. Logros académicos, alcances e insignias
                </h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={logros.length >= 15}
                  onClick={() =>
                    setLogros((prev) => [
                      ...prev,
                      { titulo: "", descripcion: "", categoria: "academico" },
                    ])
                  }
                  className="gap-1 text-xs"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  Agregar logro
                </Button>
              </div>

              {logros.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Premios, ferias de ciencia, semilleros de robótica, publicaciones o insignias.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {logros.map((item, idx) => (
                    <div
                      key={`logro-${idx}`}
                      className="space-y-2 rounded-2xl border border-border/70 bg-muted/20 p-3"
                    >
                      <div className="grid gap-2 sm:grid-cols-[1fr_180px_auto]">
                        <Input
                          value={item.titulo}
                          onChange={(e) =>
                            setLogros((prev) =>
                              prev.map((l, i) => (i === idx ? { ...l, titulo: e.target.value } : l))
                            )
                          }
                          placeholder="Ej. Primer puesto Feria Nacional de Robótica Escolar"
                          aria-label={`Logro ${idx + 1}`}
                          className="h-9 text-xs"
                        />
                        <Select
                          value={item.categoria ?? "academico"}
                          onChange={(e) =>
                            setLogros((prev) =>
                              prev.map((l, i) =>
                                i === idx
                                  ? { ...l, categoria: e.target.value as CategoriaLogro }
                                  : l
                              )
                            )
                          }
                          aria-label={`Categoría logro ${idx + 1}`}
                          className="h-9 text-xs"
                        >
                          {CATEGORIAS_LOGRO.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.label}
                            </option>
                          ))}
                        </Select>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          aria-label={`Quitar logro ${idx + 1}`}
                          onClick={() => setLogros((prev) => prev.filter((_, i) => i !== idx))}
                          className="size-9 p-0 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                      <Input
                        value={item.descripcion ?? ""}
                        onChange={(e) =>
                          setLogros((prev) =>
                            prev.map((l, i) =>
                              i === idx ? { ...l, descripcion: e.target.value } : l
                            )
                          )
                        }
                        placeholder="Descripción breve (opcional)"
                        aria-label={`Descripción logro ${idx + 1}`}
                        className="h-8 text-xs"
                      />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* 6. INTERESES, HOBBIES Y GUSTOS */}
          <Card>
            <CardContent className="space-y-3 p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
                <Heart className="size-4 text-primary" aria-hidden="true" />
                6. Intereses, hobbies y gustos
              </h2>
              <p className="text-xs text-muted-foreground">
                Compartir tus pasatiempos te acerca a tus estudiantes y genera conversaciones
                genuinas en el aula.
              </p>

              <div className="flex gap-2">
                <Input
                  value={nuevoInteres}
                  maxLength={40}
                  onChange={(e) => setNuevoInteres(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      agregarInteres(nuevoInteres);
                    }
                  }}
                  placeholder="Escribe un hobbie o gusto y pulsa Enter..."
                  aria-label="Agregar interés o hobbie"
                  className="h-9 text-xs"
                />
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={intereses.length >= 20 || nuevoInteres.trim().length === 0}
                  onClick={() => agregarInteres(nuevoInteres)}
                  className="h-9 shrink-0 gap-1 text-xs"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  Sumar
                </Button>
              </div>

              {intereses.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {intereses.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-foreground"
                    >
                      {item}
                      <button
                        type="button"
                        aria-label={`Quitar ${item}`}
                        onClick={() => setIntereses((prev) => prev.filter((x) => x !== item))}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  Sugerencias:
                </span>
                {SUGERENCIAS_INTERESES.filter(
                  (s) => !intereses.some((i) => i.toLowerCase() === s.toLowerCase())
                )
                  .slice(0, 8)
                  .map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => agregarInteres(sug)}
                      className="rounded-full border border-dashed border-border px-2.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      + {sug}
                    </button>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* 7. REDES SOCIALES Y ENLACES EDUCATIVOS */}
          <Card>
            <CardContent className="space-y-3 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
                  <Globe className="size-4 text-primary" aria-hidden="true" />
                  7. Redes sociales y enlaces educativos
                </h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={redesSociales.length >= 8}
                  onClick={() =>
                    setRedesSociales((prev) => [
                      ...prev,
                      { plataforma: "youtube", etiqueta: "", url: "" },
                    ])
                  }
                  className="gap-1 text-xs"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  Agregar enlace
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Solo se aceptan enlaces seguros que comiencen por <code>https://</code>.
              </p>

              {redesSociales.length > 0 && (
                <div className="space-y-2.5">
                  {redesSociales.map((item, idx) => (
                    <div
                      key={`red-${idx}`}
                      className="grid gap-2 rounded-2xl border border-border/70 bg-muted/20 p-3 sm:grid-cols-[160px_1fr_150px_auto]"
                    >
                      <Select
                        value={item.plataforma}
                        onChange={(e) =>
                          setRedesSociales((prev) =>
                            prev.map((r, i) =>
                              i === idx
                                ? { ...r, plataforma: e.target.value as PlataformaRedSocial }
                                : r
                            )
                          )
                        }
                        aria-label={`Plataforma ${idx + 1}`}
                        className="h-9 text-xs"
                      >
                        {PLATAFORMAS_RED_SOCIAL.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.label}
                          </option>
                        ))}
                      </Select>
                      <Input
                        type="url"
                        value={item.url}
                        onChange={(e) =>
                          setRedesSociales((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, url: e.target.value } : r))
                          )
                        }
                        placeholder="https://youtube.com/@tu-canal"
                        aria-label={`URL enlace ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Input
                        value={item.etiqueta ?? ""}
                        onChange={(e) =>
                          setRedesSociales((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, etiqueta: e.target.value } : r))
                          )
                        }
                        placeholder="Texto opcional"
                        aria-label={`Etiqueta enlace ${idx + 1}`}
                        className="h-9 text-xs"
                      />
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        aria-label={`Quitar enlace ${idx + 1}`}
                        onClick={() =>
                          setRedesSociales((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="size-9 p-0 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* BARRA FINAL DE GUARDADO */}
          <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/35 bg-card/95 p-4 shadow-md backdrop-blur-xs">
            <div className="min-w-0 flex-1">
              {estadoGuardado?.success && (
                <p
                  role="status"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-success"
                >
                  <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                  {estadoGuardado.mensaje}
                </p>
              )}
              {estadoGuardado && !estadoGuardado.success && (
                <p role="alert" className="text-sm font-semibold text-destructive">
                  {estadoGuardado.error}
                </p>
              )}
              {!estadoGuardado && (
                <p className="text-xs text-muted-foreground">
                  Todos los campos son opcionales. Los cambios se reflejan en todos tus cursos.
                </p>
              )}
            </div>

            <Button type="submit" disabled={guardando} className="min-h-11 gap-2 px-6 font-bold">
              {guardando ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="size-4" aria-hidden="true" />
              )}
              {guardando ? "Guardando..." : "Guardar mi perfil"}
            </Button>
          </div>
        </form>
      </div>

      {/* COLUMNA DERECHA: COMPLETITUD Y VISTA PREVIA EN VIVO */}
      <aside className="space-y-4 lg:sticky lg:top-20">
        <Card>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                <Award className="size-4 text-primary" aria-hidden="true" />
                Perfil completado
              </p>
              <span className="font-heading text-sm font-extrabold text-primary">
                {completitud.porcentaje}%
              </span>
            </div>
            <Progress value={completitud.porcentaje} />
            <p className="text-xs text-muted-foreground">
              {completitud.completadas} de {completitud.total} secciones con información.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-3 p-5">
            <div className="space-y-1">
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                Vista previa para estudiantes
              </p>
              <p className="text-xs text-muted-foreground">
                En tus cursos aparece <strong>siempre contraído</strong> así. Tócalo para probar
                cómo se despliega:
              </p>
            </div>

            <TutorProfileCollapsible
              nombre={nombre}
              apellido={apellido}
              perfil={perfilEnVivo}
              modoVistaPrevia
            />
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
