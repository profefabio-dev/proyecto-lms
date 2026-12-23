-- US64 (23/12/2026) — el material que quedó suelto se reparte en bloques.
--
-- `seccionId` era opcional en las tres tablas y los cinco creadores de
-- contenido ni siquiera lo recibían, asi que todo el material nacia suelto
-- y se asignaba despues a mano. Esta migracion limpia lo que ya existe;
-- que no vuelva a aparecer lo garantiza `lib/bloque-para-material.ts`.
--
-- **Esta migracion NO pone la columna en NOT NULL, a proposito.** Primero
-- se despliega el codigo que deja de producir material suelto y se vive un
-- tiempo con la base limpia; la restriccion va en una migracion aparte.
-- Poner las dos cosas juntas es como se rompio el despliegue de US51 el
-- 03/12/2026: la base migrada y el codigo viejo no se hablaban.

-- 1. Un curso puede tener material suelto y ningun bloque donde ponerlo
--    (es el caso de todos los cursos anteriores a US30). Se le crea el
--    primero, con el mismo nombre y los mismos valores que usa
--    `resolverBloqueDelMaterial` para el primer bloque de un curso nuevo.
INSERT INTO "secciones" ("id", "courseId", "titulo", "orden", "estado", "esActual", "color", "icono")
SELECT gen_random_uuid()::text, c."id", 'Bloque 1', 0, 'DISPONIBLE', true, 'cian', 'libro'
FROM "courses" c
WHERE NOT EXISTS (SELECT 1 FROM "secciones" s WHERE s."courseId" = c."id")
  AND (
    EXISTS (SELECT 1 FROM "contents" x    WHERE x."courseId" = c."id" AND x."seccionId" IS NULL)
    OR EXISTS (SELECT 1 FROM "actividades" x WHERE x."courseId" = c."id" AND x."seccionId" IS NULL)
    OR EXISTS (SELECT 1 FROM "quizzes" x     WHERE x."courseId" = c."id" AND x."seccionId" IS NULL)
  );

-- 2. Cada material suelto cae en el bloque actual de su curso, y si
--    ninguno esta marcado, en el primero por orden. Es el mismo criterio
--    que `resolverBloqueDelMaterial`: donde esta pasando la clase.
--
--    En Postgres `true` ordena despues que `false`, de ahi el DESC.
UPDATE "contents" t
SET "seccionId" = (
  SELECT s."id" FROM "secciones" s
  WHERE s."courseId" = t."courseId"
  ORDER BY s."esActual" DESC, s."orden" ASC, s."createdAt" ASC
  LIMIT 1
)
WHERE t."seccionId" IS NULL
  AND EXISTS (SELECT 1 FROM "secciones" s WHERE s."courseId" = t."courseId");

UPDATE "actividades" t
SET "seccionId" = (
  SELECT s."id" FROM "secciones" s
  WHERE s."courseId" = t."courseId"
  ORDER BY s."esActual" DESC, s."orden" ASC, s."createdAt" ASC
  LIMIT 1
)
WHERE t."seccionId" IS NULL
  AND EXISTS (SELECT 1 FROM "secciones" s WHERE s."courseId" = t."courseId");

UPDATE "quizzes" t
SET "seccionId" = (
  SELECT s."id" FROM "secciones" s
  WHERE s."courseId" = t."courseId"
  ORDER BY s."esActual" DESC, s."orden" ASC, s."createdAt" ASC
  LIMIT 1
)
WHERE t."seccionId" IS NULL
  AND EXISTS (SELECT 1 FROM "secciones" s WHERE s."courseId" = t."courseId");
