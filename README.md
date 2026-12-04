# Grano a Taza

Empuja la puerta y entra a la cafetería. Desde la entrada puedes visitar Compartir, Conocer y La cafetería.

La versión actual ofrece un recorrido simple con dibujos provisionales, navegación por teclado y temas Leche y Espresso. Consulta el [plan de entregas](docs/plan.md) y la [especificación v3](docs/especificacion-v3.md).

## Desarrollo local

Node.js 22 LTS y pnpm 10.32.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abre <http://localhost:3000>. Ver [la guía de desarrollo](docs/desarrollo.md).

## Estructura

- `src/app/`: páginas y estilos.
- `src/componentes/`: recorrido e interfaz.
- `src/datos/nodos.json`: destinos y conexiones.
- `public/medios/`: recursos optimizados.
- `docs/`: documentación.

## Licencia

Propietaria. Todos los derechos reservados. Los recursos de terceros conservan sus licencias. Ver [LICENCIA](LICENCIA) y [créditos](CREDITOS.md).
