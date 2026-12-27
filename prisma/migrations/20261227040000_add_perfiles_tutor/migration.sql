-- US33 (27/12/2026): el perfil y la hoja de vida del Tutor.
--
-- Tabla nueva, 1:1 opcional con `users`. **No toca ninguna tabla existente**:
-- lo único que cambia en `users` es la relación inversa, que vive en el
-- esquema de Prisma y no es una columna.
--
-- Las seis listas (`formacion`, `capacitaciones`, `experiencia`, `logros`,
-- `intereses`, `redesSociales`) van en JSONB por la razón explicada en
-- `schema.prisma`: solo se leen completas y solo las escribe su dueño.
--
-- `updatedAt` va NOT NULL sin DEFAULT, que es lo que genera Prisma para
-- `@updatedAt`: el valor lo pone el cliente en cada escritura. Ponerle un
-- DEFAULT en SQL lo haría aparecer como deriva entre la base y el esquema en
-- cada `migrate deploy`.
CREATE TABLE "perfiles_tutor" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "fotoUrl" TEXT,
    "titular" TEXT,
    "mensajeMotivador" TEXT,
    "biografia" TEXT,
    "formacion" JSONB,
    "capacitaciones" JSONB,
    "experiencia" JSONB,
    "logros" JSONB,
    "intereses" JSONB,
    "redesSociales" JSONB,
    "visibleParaEstudiantes" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "perfiles_tutor_pkey" PRIMARY KEY ("id")
);

-- Un Tutor tiene un perfil, no dos. La restricción es de la base y no solo de
-- la aplicación: dos perfiles del mismo docente no son un caso de uso, y la
-- pantalla tendría que elegir uno sin tener con qué.
CREATE UNIQUE INDEX "perfiles_tutor_userId_key" ON "perfiles_tutor" ("userId");

-- AddForeignKey
ALTER TABLE "perfiles_tutor" ADD CONSTRAINT "perfiles_tutor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Row Level Security, igual que en 20261112200000, 20261119040000,
-- 20261120040000, 20261125060000 y 20261127040000: una tabla de "public" sin
-- RLS se puede leer y modificar desde internet con la clave pública del
-- proyecto a través de la Data API de Supabase. Se activa sin crear políticas
-- — la aplicación entra con Prisma y con service_role, que no pasan por RLS,
-- así que para ella no cambia nada.
--
-- Aquí importa más que en otras tablas: una hoja de vida trae el nombre, la
-- foto, la trayectoria y las redes sociales de una persona real, y
-- `visibleParaEstudiantes` es una decisión del docente que la Data API
-- ignoraría por completo.
ALTER TABLE "public"."perfiles_tutor" ENABLE ROW LEVEL SECURITY;
