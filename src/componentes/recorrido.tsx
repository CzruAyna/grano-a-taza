'use client';

import { useEffect, useRef, useState } from 'react';
import nodos from '../datos/nodos.json';

type Lugar = keyof typeof nodos;

const caminos = ['compartir', 'barra', 'conocer'] as const;

const dibujos = {
  puerta:
    'M80 238V104a80 80 0 0 1 160 0v134 M101 238V104a59 59 0 0 1 118 0v134 M160 47v191 M116 113h28v70h-28z M176 113h28v70h-28z M143 201h7 M170 201h7 M61 238h198 M46 250h228',
  entrada:
    'M22 248V60h276v188 M22 60l88 67h100l88-67 M22 248l88-53h100l88 53 M110 127v68 M210 127v68 M138 195v-48h45v48 M46 213V108l42 31v49 M274 213V108l-42 31v49',
  barra:
    'M43 218h234 M54 218v-58h212v58 M70 160v-45h110v45 M84 115V93h82v22 M111 129h26 M198 151h43 M206 149v-24h26v24 M232 130h9v10h-9 M211 110q-11-10 0-20t0-20 M224 110q-11-10 0-20t0-20',
  compartir:
    'M89 93h69v22H89z M95 115v12l-10 12v62h77v-62l-10-12v-12 M170 76h68v22h-68z M176 98v12l-10 12v62h76v-62l-10-12V98 M108 164q26-36 32 0q-26 36-32 0z M187 146q26-36 32 0q-26 36-32 0z',
  conocer:
    'M160 62a74 74 0 1 1 0 148a74 74 0 1 1 0-148 M160 62v148 M86 136h148 M108 84l104 104 M108 188L212 84 M160 108a28 28 0 1 1 0 56a28 28 0 1 1 0-56',
};

function leerTema() {
  return localStorage.getItem('grano-tema');
}

export default function Recorrido() {
  const [lugar, cambiarLugar] = useState<Lugar>('puerta');
  const [detalle, cambiarDetalle] = useState('');
  const titulo = useRef<HTMLHeadingElement>(null);
  const visitado = useRef(false);

  useEffect(() => {
    const guardado = leerTema();
    if (guardado === 'leche' || guardado === 'espresso') {
      document.documentElement.dataset.tema = guardado;
    }
  }, []);

  useEffect(() => {
    if (visitado.current) titulo.current?.focus();
  }, [lugar]);

  function ir(destino: Lugar) {
    if (destino === lugar) return;
    visitado.current = true;
    cambiarDetalle('');
    cambiarLugar(destino);
  }

  const anterior: Lugar = lugar === 'entrada' ? 'puerta' : 'entrada';

  function alternarTema() {
    const actual =
      leerTema() ??
      (matchMedia('(prefers-color-scheme: light)').matches ? 'leche' : 'espresso');
    const siguiente = actual === 'espresso' ? 'leche' : 'espresso';
    document.documentElement.dataset.tema = siguiente;
    localStorage.setItem('grano-tema', siguiente);
  }

  return (
    <div
      className="recorrido"
      onKeyDown={(evento) => {
        if (evento.key === 'Escape' && lugar !== 'puerta') ir(anterior);
      }}
    >
      <header className="cabecera">
        <button type="button" onClick={() => ir('puerta')}>
          Grano a Taza
        </button>
        <button
          type="button"
          onClick={alternarTema}
          aria-label="Cambiar tema Leche o Espresso"
        >
          <span aria-hidden="true">☕</span> Cambiar tema
        </button>
      </header>
      <main className="escena" key={lugar}>
        <div className="composicion">
          <h1 ref={titulo} tabIndex={-1}>
            {nodos[lugar].titulo}
          </h1>
          <svg viewBox="0 0 320 264" className="dibujo" aria-hidden="true">
            <path d={dibujos[lugar]} pathLength="1" vectorEffect="non-scaling-stroke" />
          </svg>
          {lugar === 'puerta' && (
            <button className="acento" onClick={() => ir('entrada')}>
              Empuja.
            </button>
          )}
          {lugar === 'entrada' && (
            <nav className="caminos" aria-label="Tres caminos">
              {nodos.entrada.salidas.map((salida) => (
                <button
                  className="acento"
                  key={salida}
                  onClick={() => ir(salida as Lugar)}
                >
                  {nodos[salida as Lugar].titulo}
                </button>
              ))}
            </nav>
          )}
          {lugar === 'barra' && (
            <button
              className="acento"
              onClick={() => cambiarDetalle(detalle ? '' : '¿Lo de siempre?')}
            >
              Toca la barra
            </button>
          )}
          {lugar === 'conocer' && (
            <div className="caminos" aria-label="Notas de café">
              {['Cítrico', 'Chocolate', 'Floral'].map((nota) => (
                <button
                  key={nota}
                  aria-pressed={detalle === nota}
                  onClick={() => cambiarDetalle(nota)}
                >
                  {nota}
                </button>
              ))}
            </div>
          )}
          {lugar === 'compartir' && (
            <div className="caminos">
              {['Tengo café', 'Busco café'].map((accion) => (
                <button
                  key={accion}
                  onClick={() => cambiarDetalle(accion + ': el acceso llegará pronto.')}
                >
                  {accion}
                </button>
              ))}
            </div>
          )}
          {lugar !== 'puerta' && lugar !== 'entrada' && (
            <p className="detalle" role="status">
              {detalle}
            </p>
          )}
        </div>
      </main>
      <footer className="controles">
        {lugar !== 'puerta' && (
          <>
            <button onClick={() => ir(anterior)}>← Volver</button>
            <nav aria-label="Plano de la cafetería" className="plano">
              {caminos.map((camino) => (
                <button
                  key={camino}
                  aria-current={camino === lugar ? 'location' : undefined}
                  onClick={() => ir(camino)}
                >
                  {nodos[camino].titulo}
                </button>
              ))}
            </nav>
          </>
        )}
      </footer>
    </div>
  );
}
