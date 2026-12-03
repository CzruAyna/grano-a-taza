# Seguridad del repositorio

## Controles configurados

- `SECURITY.md`: canal privado de divulgación y manejo de secretos.
- `.github/dependabot.yml`: revisión semanal de npm y GitHub Actions.
- `secretos`: Gitleaks con historial completo, sin publicar comentarios en PR.
- `dependencias`: `pnpm audit --audit-level high`, incluidas herramientas de desarrollo.
- Acciones fijadas por commit y tokens de CI con permiso de lectura.
- Archivos de entorno, dependencias, salidas e informes fuera del control de versiones.

El análisis de dependencias depende de la base de avisos del registro; que no
haya alertas conocidas no demuestra ausencia de vulnerabilidades. No se excluyen
dependencias para ocultar resultados. Los escáneres no reemplazan una revisión.

## Configuración de GitHub

La configuración del repositorio debe mostrar análisis de secretos y protección
de push habilitados, alertas de Dependabot y actualizaciones automáticas de
seguridad habilitadas, además de reportes privados de vulnerabilidades activos.
No es necesario añadir secretos ni comprar servicios para estos controles.

`main` y `desarrollo` requieren PR y bloquean push forzado y borrado. Una vez
validada CI se exigen los checks `descripcion`, `calidad`, `secretos` y
`dependencias`, con la rama al día. No se exige que el titular apruebe su propio PR.

La configuración de Dependabot y las tareas programadas empiezan a operar cuando
sus archivos llegan a la rama predeterminada. Un archivo en una rama de trabajo
por sí solo no activa esos servicios.

## Comprobación

Antes de integrar, comprueba los checks y los ajustes de seguridad en GitHub.
La consulta de alertas debe funcionar aunque devuelva una lista vacía. Una lista
vacía es un resultado válido; no se crea una alerta artificial para probarlo.

Para dependencias en local:

```sh
pnpm audit --audit-level high
```

Si el análisis detecta algo, revisa y corrige antes de integrar. Para un secreto,
revoca o rota primero y sigue [SECURITY.md](../SECURITY.md).
