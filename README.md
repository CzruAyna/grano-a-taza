# Grano a Taza

Web de una cafetería de especialidad y su comunidad de intercambio de café entre
consumidores. Trueque café por café, catas por calidad del grano y un asistente de IA
propio que reconoce cada café y entiende a cada catador.

## Estado

En desarrollo. La especificación y la hoja de ruta se incorporan en el PR-002,
en `docs/plan.md`. Los números PR-XXX identifican entregas del plan; GitHub asigna
su propia numeración a las solicitudes de cambio.

## Características previstas

- Experiencia cinematográfica: puertas que se abren, 3D y escenas por scroll.
- Trueque de café en cantidades menores a 1 kg y regalos en fechas especiales.
- Calificación por calidad del grano, sin estrellas.
- IA gratuita y propia para analizar comentarios.
- Privacidad: direcciones cifradas y perfiles detallados privados.
- Uso desde PC, tablet y teléfono.

## Estructura prevista

- `src/app/`: páginas y convenciones obligatorias de Next.js.
- `src/escenas/`: escenas cinematográficas.
- `src/componentes/`: interfaz.
- `src/lib/`: autenticación, base de datos, cifrado y validaciones.
- `prisma/`: modelo de datos, desde PR-048.
- `trabajador-ia/`: asistente de IA, desde PR-119.
- `public/medios/`: fotos y modelos 3D optimizados.
- `docs/`: documentación.

## Licencia

Propietaria: todos los derechos reservados. Ver [LICENCIA](LICENCIA).
Los recursos de terceros conservan sus licencias; su registro se incorporará
en `CREDITOS.md` en el PR-012. La visibilidad pública no concede una licencia de uso.
