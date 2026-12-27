"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserCog,
  GraduationCap,
  BookOpen,
  Library,
  IdCard,
  Route as RouteIcon,
  Award,
  Search,
  Building2,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { LogoutButton } from "@/components/logout-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { CourseThemeScope } from "@/components/course-theme-scope";
import { puedePersonalizarColores } from "@/lib/tema-ui";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, iniciales } from "@/components/ui/avatar";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";

type RolConocido = "ADMINISTRADOR" | "TUTOR" | "ESTUDIANTE" | "SUPERADMIN";
type Usuario = { nombre: string; apellido: string; rol: string };

const NAV_POR_ROL: Record<RolConocido, { href: string; label: string; icon: LucideIcon }[]> = {
  ADMINISTRADOR: [
    { href: "/admin", label: "Panel", icon: LayoutDashboard },
    { href: "/admin/tutores", label: "Tutores", icon: UserCog },
    { href: "/admin/usuarios", label: "Usuarios", icon: Users },
  ],
  TUTOR: [
    { href: "/tutor", label: "Panel", icon: LayoutDashboard },
    { href: "/tutor/estudiantes", label: "Estudiantes", icon: GraduationCap },
    // US32 (26/11/2026): gestión de salones y grupos escolares.
    { href: "/tutor/grupos", label: "Grupos", icon: Users },
    { href: "/tutor/cursos", label: "Mis cursos", icon: BookOpen },
    // US44 (20/11/2026): las rutas de aprendizaje son una entidad propia,
    // no una pestaña dentro de un curso — un curso puede estar en varias
    // rutas, así que tienen su lugar en el menú al mismo nivel.
    { href: "/tutor/rutas", label: "Rutas", icon: RouteIcon },
    // US48 (23/11/2026): el material que comparten otros docentes. Va en el
    // menú y no dentro de "Mis cursos" porque no es material propio — es la
    // puerta a lo de los demás.
    { href: "/tutor/catalogo", label: "Catálogo", icon: Library },
    // US33 (27/12/2026): perfil motivacional y hoja de vida del Tutor.
    { href: "/tutor/perfil", label: "Mi perfil", icon: IdCard },
  ],
  ESTUDIANTE: [
    { href: "/estudiante", label: "Mis cursos", icon: BookOpen },
    { href: "/estudiante/rutas", label: "Rutas", icon: RouteIcon },
    // US46 (20/11/2026): el estudiante tenía sus notas repartidas dentro de
    // cada actividad y cada quiz, sin ningún lugar donde ver "cómo voy".
    { href: "/estudiante/notas", label: "Mis notas", icon: Award },
    { href: "/estudiante/buscar", label: "Buscar", icon: Search },
  ],
  // US25: el Super Administrador solo gestiona espacios, no cursos ni
  // usuarios individuales dentro de un espacio (eso le corresponde al
  // Administrador de cada uno).
  SUPERADMIN: [{ href: "/superadmin", label: "Espacios", icon: Building2 }],
};

const ETIQUETA_ROL: Record<RolConocido, string> = {
  ADMINISTRADOR: "Administrador",
  TUTOR: "Tutor",
  ESTUDIANTE: "Estudiante",
  SUPERADMIN: "Super Administrador",
};

/**
 * Shell de las tres áreas protegidas de la plataforma (Admin/Tutor/
 * Estudiante). Menú lateral izquierdo, estilo Chamilo: en pantallas anchas
 * (md+) nunca desaparece del todo — se colapsa a un riel de solo íconos
 * (`abierto = false`) o se expande a panel completo con etiquetas
 * (`abierto = true`); en pantallas angostas se sigue comportando como un
 * panel superpuesto con fondo oscurecido detrás, porque ahí no hay espacio
 * para dejar un riel fijo. El mismo botón de hamburguesa en el header
 * controla ambos casos. Recibe el usuario ya resuelto por la página (todas
 * las páginas protegidas ya hacen esa consulta para su propia guarda de
 * sesión/rol), así que no repite ninguna consulta a la base de datos.
 */
export function AppShell({
  usuario,
  breadcrumbs,
  accion,
  courseId,
  children,
}: {
  usuario: Usuario;
  /** Ruta de navegación mostrada en el header (opcional, no rompe páginas que no la pasen). */
  breadcrumbs?: BreadcrumbItem[];
  /**
   * Acción de la pantalla, a la derecha de la barra superior (26/11/2026).
   * La usa "Ver como estudiante" (US42): en la plataforma del colegio ese
   * interruptor vive permanente arriba, y acá estaba entre los accesos de
   * la cabecera del curso, donde se perdía. Es opcional, así que ninguna
   * pantalla que no la pase cambia.
   */
  accion?: React.ReactNode;
  /** US75: cuando la pantalla pertenece a un curso, aplica su ambiente/color propio si el docente lo personalizó. */
  courseId?: string;
  children: React.ReactNode;
}) {
  // Paquete 2 de interfaz (2026-11-12): antes había un solo estado
  // (`abierto`, iniciado en true) para los dos modos. En celular eso hacía
  // que el menú arrancara desplegado ENCIMA del contenido en cada página —
  // y como cada página monta su propio AppShell, reaparecía abierto en cada
  // navegación. Ahora son dos estados independientes:
  //  - `expandido` (solo escritorio, md+): menú ancho o riel de íconos;
  //    arranca expandido, como siempre.
  //  - `movilAbierto` (solo celular, < md): panel superpuesto; arranca
  //    cerrado y se cierra solo al navegar (la página siguiente lo monta
  //    de nuevo cerrado).
  const [expandido, setExpandido] = useState(true);
  const [movilAbierto, setMovilAbierto] = useState(false);

  function alternarMenu() {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setExpandido((v) => !v);
    } else {
      setMovilAbierto((v) => !v);
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Fondo oscurecido: solo tiene efecto en pantallas angostas (md:hidden) —
          ahí el menú se superpone al contenido en vez de correrlo. */}
      {movilAbierto && (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMovilAbierto(false)}
        />
      )}

      <Sidebar
        usuario={usuario}
        abierto={expandido}
        movilAbierto={movilAbierto}
        onCerrar={() => setMovilAbierto(false)}
      />

      {/* Reserva el ancho del menú en pantallas anchas: 16rem expandido,
          4rem (riel de íconos) colapsado. En pantallas angostas queda
          oculto (el menú siempre se superpone ahí). */}
      <div
        aria-hidden="true"
        className={cn(
          "hidden shrink-0 transition-[width] duration-200 md:block",
          expandido ? "w-64" : "w-16"
        )}
      />

      <div className="min-w-0 flex-1 flex flex-col">
        <div className="flex min-w-0 items-center gap-3 border-t-2 border-t-primary/80 border-b bg-card px-4 py-3">
          <button
            type="button"
            onClick={alternarMenu}
            className="shrink-0 rounded-2xl p-2 text-muted-foreground hover:bg-muted hover:text-foreground touch:p-3"
            aria-label="Mostrar u ocultar el menú"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          <span className="text-sm font-bold text-foreground md:hidden">
            Plataforma <span className="text-primary">Fabio Aguirre</span>
          </span>
          {breadcrumbs && breadcrumbs.length > 0 && (
            <div className="hidden min-w-0 md:block">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {/* US90: Estudiantes solo alternan Claro/Oscuro (modo simple);
                Superadmin, Admin y Tutor acceden al panel completo de colores. */}
            <ThemeToggle
              modo={puedePersonalizarColores(usuario.rol) ? "completo" : "simple"}
            />
            {accion}
          </div>
        </div>

        <div className="flex-1">
          {courseId ? <CourseThemeScope courseId={courseId}>{children}</CourseThemeScope> : children}
        </div>
      </div>
    </div>
  );
}

function Sidebar({
  usuario,
  abierto,
  movilAbierto,
  onCerrar,
}: {
  usuario: Usuario;
  /** Escritorio: menú expandido (true) o riel de íconos (false). */
  abierto: boolean;
  /** Celular: panel superpuesto visible (true) u oculto (false). */
  movilAbierto: boolean;
  onCerrar: () => void;
}) {
  const pathname = usePathname();
  const enlaces = NAV_POR_ROL[usuario.rol as RolConocido] ?? [];
  const inicioHref = enlaces[0]?.href ?? "/dashboard";
  const etiquetaRol = ETIQUETA_ROL[usuario.rol as RolConocido] ?? usuario.rol;

  return (
    <aside
      className={cn(
        // Menú lateral oscuro (pase de diseño de 2026-09-08, estilo Canvas
        // LMS): `bg-sidebar`/`text-sidebar-foreground`/`border-sidebar-border`
        // en vez de los tokens genéricos `bg-card`/`border` que antes hacían
        // que este panel se viera igual que el resto de la página clara.
        "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200",
        "w-64 md:translate-x-0",
        movilAbierto ? "translate-x-0" : "-translate-x-full",
        abierto ? "md:w-64" : "md:w-16"
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 border-b border-sidebar-border px-4 py-4",
          abierto ? "justify-between" : "md:justify-center md:px-2"
        )}
      >
        {/* Antes iba en una sola línea con `truncate`, que le cortaba
            "Fabio Aguirre" con puntos suspensivos porque no entraba junto
            con "Plataforma" en el ancho del panel. Se separa en dos líneas
            (rótulo + nombre) para que el nombre completo se vea siempre,
            sin depender del ancho disponible. Colapsado (solo en desktop,
            ver arriba) se reduce a las iniciales dentro de un círculo. */}
        <Link href={inicioHref} className="flex min-w-0 flex-col leading-tight">
          <span className={cn("text-xs font-medium text-sidebar-foreground/60", !abierto && "md:hidden")}>
            Plataforma
          </span>
          <span
            className={cn(
              "break-words text-base font-bold tracking-tight text-sidebar-primary",
              !abierto &&
                "md:flex md:size-8 md:items-center md:justify-center md:rounded-full md:bg-sidebar-primary/15 md:text-xs md:break-normal"
            )}
          >
            {abierto ? "Fabio Aguirre" : <span className="md:hidden">Fabio Aguirre</span>}
            {!abierto && <span className="hidden md:inline">FA</span>}
          </span>
        </Link>
        {/* Recomendación del docente evaluador (05/09/2026): en escritorio,
            con el menú expandido, esta X y el botón de hamburguesa del
            header hacían exactamente lo mismo (colapsar el menú) uno al
            lado del otro, sin que la X aportara nada distinto. Ahora la X
            solo existe en pantallas angostas (`md:hidden` fijo, ya no
            condicionado a `abierto`), donde sí cumple un rol propio: cerrar
            el panel superpuesto — ahí el botón de hamburguesa del header
            queda tapado por el propio panel mientras está abierto, así que
            la X es el único control alcanzable. En escritorio, el único
            control para colapsar/expandir queda siendo la hamburguesa. */}
        <button
          type="button"
          onClick={onCerrar}
          className="shrink-0 rounded-2xl p-1.5 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground touch:p-2.5 md:hidden"
          aria-label="Cerrar menú"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        className={cn("flex-1 space-y-1 overflow-y-auto px-2 py-4", !abierto && "md:px-2")}
        aria-label="Navegación principal"
      >
        {enlaces.map((enlace) => {
          const activo =
            enlace.href === pathname ||
            (enlace.href !== inicioHref && pathname?.startsWith(`${enlace.href}/`));
          const Icono = enlace.icon;

          return (
            <Link
              key={enlace.href}
              href={enlace.href}
              title={!abierto ? enlace.label : undefined}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium transition-colors touch:py-3",
                !abierto && "md:justify-center md:px-2",
                activo
                  ? "bg-sidebar-primary/15 text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icono className="size-4 shrink-0" aria-hidden="true" />
              <span className={cn(!abierto && "md:hidden")}>{enlace.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={cn("space-y-3 border-t border-sidebar-border px-3 py-4", !abierto && "md:flex md:flex-col md:items-center md:px-2")}>
        <div className={cn("flex items-center gap-2", !abierto && "md:flex-col")}>
          <Avatar
            className={cn("bg-sidebar-primary/20 text-sidebar-primary", !abierto && "md:size-8")}
            title={!abierto ? `${usuario.nombre} ${usuario.apellido}` : undefined}
          >
            <AvatarFallback>{iniciales(usuario.nombre, usuario.apellido)}</AvatarFallback>
          </Avatar>
          <div className={cn("min-w-0", !abierto && "md:hidden")}>
            {/* Antes truncaba con "..." en una sola línea; a pedido del
                docente, ahora el nombre completo se ve siempre, envolviendo
                en varias líneas si hace falta (el panel tiene ancho fijo de
                16rem, así que no desborda). */}
            <p className="text-sm font-medium break-words text-sidebar-foreground">
              {usuario.nombre} {usuario.apellido}
            </p>
            <Badge variant="secondary">{etiquetaRol}</Badge>
          </div>
        </div>
        <div className={cn(!abierto && "md:hidden")}>
          <LogoutButton />
        </div>
        <div className={cn("hidden", !abierto && "md:block")}>
          <LogoutButton iconOnly />
        </div>
      </div>
    </aside>
  );
}
