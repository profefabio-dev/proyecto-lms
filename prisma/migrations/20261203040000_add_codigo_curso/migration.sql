-- US51 (03/12/2026): el código de clase deja de derivarse del id del curso y
-- pasa a ser una columna propia, para que el docente pueda **restablecerlo**
-- cuando se le filtre. Antes era el id, así que la única forma de cambiarlo
-- era rehacer el curso entero.

ALTER TABLE "public"."courses" ADD COLUMN "codigo" TEXT;

-- Los cursos que ya existen se quedan con **el código que ya tenían** —los
-- primeros ocho caracteres de su id, en mayúsculas—, para no invalidar los
-- que el docente haya compartido o proyectado. Una migración no le cambia el
-- código a nadie por la espalda: cambiarlo es una decisión suya, y para eso
-- está el botón.
UPDATE "public"."courses"
SET "codigo" = upper(substring(replace("id", '-', '') from 1 for 8))
WHERE "codigo" IS NULL;

ALTER TABLE "public"."courses" ALTER COLUMN "codigo" SET NOT NULL;

-- Único **e indexado**: lo primero evita que dos cursos compartan código y
-- lo segundo es lo que permite buscar por igualdad exacta en vez de traerse
-- todos los cursos publicados para filtrarlos en memoria, que es lo que
-- había que hacer cuando el código era un prefijo del id.
CREATE UNIQUE INDEX "courses_codigo_key" ON "public"."courses"("codigo");
