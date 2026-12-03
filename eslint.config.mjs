import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".claude/**",
    ".codex/**",
  ]),
  // **Una importación sin usar es un error, no un aviso** (03/12/2026).
  //
  // `EnrollGroupDialog` estuvo importado en la página del curso y nunca
  // renderizado: "matricular un salón completo" no existía desde el
  // navegador, aunque la acción estuviera construida, autorizada y probada.
  // Lo único que lo señalaba era un aviso perdido entre otros diecinueve,
  // y los avisos no rompen el CI, así que nadie los miraba. Al subirlo a
  // error, una importación que sobra para el build y un control que
  // desapareció de la pantalla **se vuelven lo mismo**: algo que no pasa.
  //
  // El prefijo `_` sigue siendo la forma de decir "esto no se usa a
  // propósito" (`_bucket` en las pruebas de Storage, `_prevState` en cada
  // Server Action).
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
  },
  // Los archivos de prueba mockean Prisma/Supabase con "as any" a propósito
  // (convención documentada en progress.md) — sin esto, `npm run lint` falla
  // en CI aunque el código de la aplicación esté limpio.
  {
    files: ["**/*.test.ts", "**/*.test.tsx"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
]);

export default eslintConfig;
