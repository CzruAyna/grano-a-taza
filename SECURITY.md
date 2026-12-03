# Política de seguridad

## Alcance mantenido

El proyecto está en su etapa de fundación y todavía no tiene una versión pública
de la aplicación en producción. Se mantienen los estados actuales de `main` y
`desarrollo`. La presencia de una característica en el plan no implica que ya
esté disponible ni que sus controles de seguridad estén implementados.

## Reportar una vulnerabilidad

Usa **Security → Report a vulnerability** en
<https://github.com/CzruAyna/grano-a-taza/security/advisories/new>.
El reporte se comparte en privado con quienes mantienen el proyecto. No abras
un issue público para describir una vulnerabilidad o divulgar un secreto.

Incluye versión o commit afectado, pasos de reproducción con datos ficticios,
impacto observado y, si lo conoces, una propuesta de corrección. No incluyas
credenciales activas, direcciones de personas ni otros datos reales. No accedas
a datos ajenos ni interrumpas servicios para demostrar un fallo.

Se intentará confirmar la recepción en siete días y comunicar los siguientes
pasos de investigación; es un objetivo de atención, no una garantía de plazo.
Coordina la divulgación con el titular una vez que exista una corrección.

## Gestión de secretos

Si se filtra un secreto, revócalo o rótalo en el servicio de origen inmediatamente.
Borrar el archivo o un commit no invalida la credencial. Evalúa el alcance y
coordina la retirada del historial cuando corresponda. Nunca pegues el valor del
secreto en issues, PR, registros de CI ni solicitudes de soporte públicas.

Los archivos `.env*` están excluidos, salvo el futuro `.env.ejemplo`. Usa datos
ficticios y variables de entorno para cualquier integración. Esta base no necesita
secretos para compilar ni para ejecutar sus pruebas.

## Controles del repositorio

GitHub analiza secretos y bloquea pushes con credenciales conocidas. Dependabot
revisa dependencias npm y acciones; Gitleaks analiza el historial y CI consulta
las alertas de dependencias. Los controles, su verificación y sus límites se
describen en [la guía de seguridad](docs/seguridad.md).

Estos controles no equivalen a una auditoría de seguridad de la aplicación.
Autenticación, direcciones cifradas y permisos de la comunidad se implementarán
en sus fases correspondientes.
