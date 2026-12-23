-- US64 (23/12/2026) — cada bloque de un curso tiene su color y su icono.
--
-- Se guarda la CLAVE del color ("cian"), nunca el tono. Los tonos viven en
-- `app/globals.css`, en las clases `.bloque-*`, para que corregir el tema
-- corrija todos los cursos a la vez. Ver la cabecera de `lib/bloques.ts`.
--
-- Las dos columnas son NOT NULL con valor por defecto: un bloque sin color
-- no existe, y pedirle al codigo que maneje el caso nulo solo mueve la
-- decision a otro lado.

ALTER TABLE "secciones" ADD COLUMN "color" TEXT NOT NULL DEFAULT 'cian';
ALTER TABLE "secciones" ADD COLUMN "icono" TEXT NOT NULL DEFAULT 'libro';

-- Relleno de lo que ya existe.
--
-- Si todos los bloques existentes quedaran en 'cian', esta historia habria
-- agregado una columna y ningun curso se veria distinto: el problema que
-- vino a resolver —que todos los bloques se dibujan igual— seguiria igual
-- hasta que el docente entrara bloque por bloque. Asi que el color se
-- reparte rotando por la posicion del bloque DENTRO DE SU CURSO, que es lo
-- mismo que hace `colorPorPosicion` en `lib/bloques.ts` para los bloques
-- nuevos. Un curso que nadie toque igual queda con sus bloques distinguibles.
--
-- El orden de este arreglo tiene que coincidir con `COLORES_BLOQUE` de
-- `lib/bloques.ts`. Hay una prueba que falla si dejan de coincidir
-- (`lib/bloques.test.ts`), porque es el tipo de desajuste que nadie nota
-- hasta que un curso viejo y uno nuevo se pintan distinto.
WITH numeradas AS (
  SELECT
    "id",
    (ROW_NUMBER() OVER (PARTITION BY "courseId" ORDER BY "orden", "createdAt") - 1) AS pos
  FROM "secciones"
)
UPDATE "secciones" s
SET "color" = (ARRAY['cian', 'ambar', 'violeta', 'verde', 'rosa', 'lima'])[(n.pos % 6) + 1]
FROM numeradas n
WHERE s."id" = n."id";

-- El icono no se reparte: no hay forma de adivinar de que trata un bloque
-- por su posicion. Todos quedan en 'libro' y el docente los cambia cuando
-- quiera. Un icono repetido no miente; uno inventado si.
