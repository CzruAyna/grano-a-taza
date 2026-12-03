# Cómo contribuir

Este repositorio es público y propietario. Antes de reutilizar materiales o
contribuir, coordina con el titular; la visibilidad no concede una licencia de
uso. Consulta [LICENCIA](LICENCIA) y [el plan](docs/plan.md).

## Alcance e idioma

Cada rama implementa una entrega del plan. Código propio, variables, funciones,
comentarios, documentación, commits y PR se escriben en español. Conserva los
nombres exigidos por herramientas, como `page.tsx`, `layout.tsx`, `package.json`,
`metadata`, `children` y las claves de configuración. No traduzcas APIs externas.

No incluyas funciones de fases posteriores para completar una entrega anterior.
Señala explícitamente lo que todavía es una propuesta.

## Ramas y commits

- `main`: producción; PR-001 es la única inicialización directa.
- `desarrollo`: integración mediante PR con verificaciones satisfactorias.
- `funcion/<nombre>`: funciones del plan.
- `escena/<nombre>`: escenas cinematográficas.
- `arreglo/<nombre>`: correcciones.
- `experimento/<nombre>`: pruebas descartables.
- `version/<x.y>`: lanzamientos.

Usa mensajes como `func: preparar la página inicial`, `arreglo: corregir el foco`,
`docs: explicar el flujo`, `prueba: cubrir el formulario`. Otros prefijos permitidos:
`escena:`, `refactor:` y `estilo:`. No hagas push forzado a ramas compartidas.

## Preparar el entorno

Desde PR-005 se requiere Node.js 22 LTS y pnpm, en la versión fijada en
`package.json`. La primera entrega no necesita cuentas externas ni secretos.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Los comandos se incorporan gradualmente: calidad en PR-006, pruebas en PR-007 y
automatización en PR-008. Con la serie completa:

```sh
pnpm lint
pnpm formato:comprobar
pnpm tipos
pnpm pruebas
pnpm build
pnpm exec playwright install chromium
pnpm pruebas:e2e
```

Husky ejecuta lint-staged antes de cada commit desde PR-006. Usa la instalación
normal para activar el gancho; no omitas las verificaciones en trabajo habitual.

## Presentar un PR

1. Parte de `desarrollo` y crea la rama indicada en el plan.
2. Usa un título con el prefijo del tipo de cambio (`docs:`, `func:`, `prueba:`,
   etc.). No incluyas identificadores numerados del plan en títulos ni
   descripciones. Describe objetivo, archivos, tareas, criterio y dependencias.
3. Ejecuta las verificaciones apropiadas y registra resultados reales.
4. En cambios visuales adjunta capturas de PC, tablet y teléfono. Comprueba teclado
   y `prefers-reduced-motion` si hay animaciones.
5. Solicita revisión y espera CI antes de integrar.

Cuando varias entregas dependen de cambios todavía sin integrar, apila las ramas:
cada PR apunta temporalmente al anterior. Integra en orden y cambia el destino a
`desarrollo` al integrar su dependencia. Así cada diff contiene una sola entrega.
Los números PR-XXX del plan no tienen que coincidir con la numeración de GitHub.

## Privacidad y recursos

No subas `.env`, credenciales, direcciones, fotografías personales ni bases reales.
Usa datos ficticios. Registra fuente y licencia de cualquier recurso de terceros;
el registro `CREDITOS.md` se prepara en PR-012. Reporta vulnerabilidades en privado,
nunca en un issue público.

## Criterio de revisión

Revisa accesibilidad, tamaños de pantalla, errores y degradación sin IA. Los
intercambios serán solo entre consumidores, sin dinero y menores a 1 kg. Esas
reglas de dominio se implementarán y probarán en sus PR correspondientes.
