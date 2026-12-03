# Desarrollo local

Usa Node.js 22 LTS y pnpm 10.32.1 (fijado en `package.json`). Node.js 24 también
está permitido para desarrollo; CI valida Node.js 22.

```sh
corepack enable
corepack prepare pnpm@10.32.1 --activate
pnpm install --frozen-lockfile
pnpm dev
```

Si tu instalación de Node no incluye Corepack, instala pnpm desde su distribución
oficial: `npm install --global pnpm@10.32.1`.

Abre <http://localhost:3000>. Esta base no requiere variables de entorno ni
servicios externos. La validación de entorno corresponde al PR-010.

```sh
pnpm tipos
pnpm build
pnpm start
```

`pnpm start` sirve la compilación de producción creada por `pnpm build`.
La estructura parte de `create-next-app@16.5.0`, con TypeScript estricto,
App Router, Tailwind CSS y el alias `@/*` hacia `src/`.

Las carpetas propias usan nombres en español; Next.js conserva sus nombres de
archivo convencionales. No se cargan fuentes, imágenes ni servicios remotos
para representar esta página inicial.

Referencias: [instalación de Next.js](https://nextjs.org/docs/app/getting-started/installation)
y [CLI create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Calidad y commits

```sh
pnpm lint
pnpm formato:comprobar
pnpm tipos
```

`pnpm formato` aplica el formato. `pnpm install` ejecuta `prepare` para habilitar
Husky; su gancho `pre-commit` usa lint-staged para verificar solo lo preparado.
La especificación original y la copia del plan se conservan sin reformatear.
Los archivos generados y los informes quedan excluidos de las herramientas.

## Pruebas

```sh
pnpm pruebas
pnpm build
pnpm exec playwright install chromium
pnpm pruebas:e2e
```

Vitest verifica el contenido, los destinos y el enlace de salto. Playwright sirve
la compilación de producción en el puerto 3100 y comprueba idioma, navegación
con teclado, errores de ejecución, ausencia de desbordamiento y lectura con
movimiento reducido en PC, tablet y teléfono. No hace falta iniciar otro servidor.
`pnpm pruebas:observar` ejecuta las pruebas de unidad en modo de observación.
Los informes locales están en `playwright-report/` y `test-results/`.

## Integración continua

GitHub Actions ejecuta `descripcion` y `calidad` al abrir o actualizar solicitudes
hacia main o desarrollo, al editar sus metadatos y al integrar cambios. Calidad
verifica formato, lint, tipos, pruebas unitarias, compilación y navegador sobre
Node.js 22. Los informes de Playwright se conservan siete días como artefactos.
Las acciones están fijadas por SHA y el token solo puede leer el repositorio.

Los títulos llevan un prefijo según el tipo de cambio. Títulos y descripciones
no incluyen identificadores numerados del plan; `herramientas/verificar-descripcion.mjs`
comprueba esta regla a partir del evento JSON, sin evaluar su texto como código.

Al integrar la configuración de CI y comprobar su primera ejecución, los checks
`descripcion` y `calidad` se exigen en la protección de ambas ramas principales.
