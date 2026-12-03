# Grano a Taza

Web de una cafeterÃ­a de especialidad y su comunidad de intercambio de cafÃ© entre
consumidores. Trueque cafÃ© por cafÃ©, catas por calidad del grano y un asistente de IA
propio que reconoce cada cafÃ© y entiende a cada catador.

## Estado

En desarrollo. La especificaciÃ³n y la hoja de ruta se incorporan en el PR-002,
en `docs/plan.md`. Los nÃºmeros PR-XXX identifican entregas del plan; GitHub asigna
su propia numeraciÃ³n a las solicitudes de cambio.

## CaracterÃ­sticas previstas

- Experiencia cinematogrÃ¡fica: puertas que se abren, 3D y escenas por scroll.
- Trueque de cafÃ© en cantidades menores a 1 kg y regalos en fechas especiales.
- CalificaciÃ³n por calidad del grano, sin estrellas.
- IA gratuita y propia para analizar comentarios.
- Privacidad: direcciones cifradas y perfiles detallados privados.
- Uso desde PC, tablet y telÃ©fono.

## Desarrollo local

Node.js 22 LTS y pnpm 10.32.1. No se necesitan secretos en esta etapa.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abre <http://localhost:3000>. Ver [la guía de desarrollo](docs/desarrollo.md).

## Estructura prevista

- `src/app/`: pÃ¡ginas y convenciones obligatorias de Next.js.
- `src/escenas/`: escenas cinematogrÃ¡ficas.
- `src/componentes/`: interfaz.
- `src/lib/`: autenticaciÃ³n, base de datos, cifrado y validaciones.
- `prisma/`: modelo de datos, desde PR-048.
- `trabajador-ia/`: asistente de IA, desde PR-119.
- `public/medios/`: fotos y modelos 3D optimizados.
- `docs/`: documentaciÃ³n.

## Licencia

Propietaria: todos los derechos reservados. Ver [LICENCIA](LICENCIA).
Los recursos de terceros conservan sus licencias; su registro se incorporarÃ¡
en `CREDITOS.md` en el PR-012. La visibilidad pÃºblica no concede una licencia de uso.
