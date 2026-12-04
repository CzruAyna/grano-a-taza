'use client';

import { useId, useState } from 'react';

const cafes = [
  { nombre: 'Caranavi', origen: 'Bolivia', proceso: 'Lavado', notas: 'Cacao · naranja' },
  { nombre: 'Huila', origen: 'Colombia', proceso: 'Lavado', notas: 'Panela · mandarina' },
  {
    nombre: 'Yirgacheffe',
    origen: 'Etiopía',
    proceso: 'Natural',
    notas: 'Arándano · jazmín',
  },
  { nombre: 'Tarrazú', origen: 'Costa Rica', proceso: 'Honey', notas: 'Miel · manzana' },
];

const recetas = {
  V60: { proporcion: 250 / 16, unidad: 'ml de agua' },
  'Prensa francesa': { proporcion: 500 / 30, unidad: 'ml de agua' },
  Espresso: { proporcion: 2, unidad: 'g de bebida en taza' },
};

export default function ExplorarCafe() {
  const identificador = useId();
  const [proceso, cambiarProceso] = useState('Todos');
  const [metodo, cambiarMetodo] = useState<keyof typeof recetas>('V60');
  const [dosis, cambiarDosis] = useState('16');
  const visibles = cafes.filter(
    (cafe) => proceso === 'Todos' || cafe.proceso === proceso,
  );
  const receta = recetas[metodo];
  const gramos = Number(dosis);
  const valida = Number.isFinite(gramos) && gramos >= 1 && gramos <= 200;
  const cantidad = new Intl.NumberFormat('es', { maximumFractionDigits: 1 }).format(
    gramos * receta.proporcion,
  );

  return (
    <>
      <section id="cafes" className="marco bloque">
        <p className="rotulo">Catálogo demostrativo</p>
        <h2>Explora los cafés.</h2>
        <p>Perfiles de ejemplo para comparar procesos y notas de sabor.</p>
        <label className="campo">
          Proceso
          <select
            value={proceso}
            onChange={(evento) => cambiarProceso(evento.target.value)}
          >
            {['Todos', 'Lavado', 'Natural', 'Honey'].map((opcion) => (
              <option key={opcion}>{opcion}</option>
            ))}
          </select>
        </label>
        <p role="status">
          {visibles.length === 1 ? '1 café' : visibles.length + ' cafés'}
        </p>
        <div className="rejilla">
          {visibles.map((cafe) => (
            <article className="ficha-cafe" key={cafe.nombre}>
              <p className="rotulo">
                {cafe.origen} · {cafe.proceso}
              </p>
              <h3>{cafe.nombre}</h3>
              <p>{cafe.notas}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="calculadora" className="metodos">
        <div className="marco bloque">
          <p className="rotulo">Calculadora de preparación</p>
          <h2>Ajusta tu receta.</h2>
          <div className="controles-receta">
            <label className="campo">
              Método
              <select
                value={metodo}
                onChange={(evento) =>
                  cambiarMetodo(evento.target.value as keyof typeof recetas)
                }
              >
                {Object.keys(recetas).map((opcion) => (
                  <option key={opcion}>{opcion}</option>
                ))}
              </select>
            </label>
            <label className="campo">
              Café en gramos
              <input
                id={identificador}
                type="number"
                min="1"
                max="200"
                step="any"
                value={dosis}
                onChange={(evento) => cambiarDosis(evento.target.value)}
              />
            </label>
          </div>
          <output className="cantidad" htmlFor={identificador}>
            {valida
              ? cantidad + ' ' + receta.unidad
              : 'Introduce entre 1 y 200 gramos de café.'}
          </output>
        </div>
      </section>
    </>
  );
}
