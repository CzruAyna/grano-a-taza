import { defineConfig, globalIgnores } from "eslint/config";
import reglasRendimiento from "eslint-config-next/core-web-vitals";
import reglasTipos from "eslint-config-next/typescript";

const configuracionESLint = defineConfig([
  ...reglasRendimiento,
  ...reglasTipos,
  // Exclusiones de archivos generados.
  globalIgnores([
    // Salidas de Next.js y tipos generados.
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default configuracionESLint;
