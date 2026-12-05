'use client';

import { useEffect, useRef, useState } from 'react';
import { Fachada, Interior } from './donde-sanchito';
import nodos from '../datos/nodos.json';

type Lugar = keyof typeof nodos;

const caminos = ['compartir', 'barra', 'conocer'] as const;

const dibujos = {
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
  const [abriendo, cambiarApertura] = useState(false);
  const [tintasEnPausa, pausarTintas] = useState(false);
  const [detalle, cambiarDetalle] = useState('');
  const titulo = useRef<HTMLHeadingElement>(null);
  const ajustes = useRef<HTMLDetailsElement>(null);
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

  useEffect(() => {
    if (!abriendo) return;
    const respaldo = window.setTimeout(() => {
      visitado.current = true;
      cambiarApertura(false);
      cambiarLugar('entrada');
    }, 850);
    return () => window.clearTimeout(respaldo);
  }, [abriendo]);

  function ir(destino: Lugar) {
    if (destino === lugar) return;
    cambiarApertura(false);
    visitado.current = true;
    if (ajustes.current) ajustes.current.open = false;
    cambiarDetalle('');
    cambiarLugar(destino);
  }

  function abrirPuerta() {
    if (abriendo) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      ir('entrada');
    } else {
      cambiarApertura(true);
    }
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

  const fotografico = lugar === 'puerta' || lugar === 'entrada' || lugar === 'barra';

  return (
    <div
      className="recorrido"
      data-fotografico={fotografico}
      data-pausa={tintasEnPausa}
      onKeyDown={(evento) => {
        if (evento.key !== 'Escape') return;
        if (ajustes.current?.open) {
          ajustes.current.open = false;
          ajustes.current.querySelector('summary')?.focus();
        } else if (lugar !== 'puerta') ir(anterior);
      }}
    >
      <header className="cabecera">
        {lugar === 'puerta' ? (
          <h1 ref={titulo} tabIndex={-1}>
            Grano a Taza
          </h1>
        ) : (
          <button className="marca" onClick={() => ir('puerta')}>
            Grano a Taza
          </button>
        )}
        <details
          ref={ajustes}
          className="ajustes"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
          }}
        >
          <summary aria-label="Ajustes del recorrido" title="Ajustes del recorrido">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M3 7h8m4 0h6M3 17h3m5 0h10" />
              <circle cx="13" cy="7" r="2.5" />
              <circle cx="8.5" cy="17" r="2.5" />
            </svg>
          </summary>
          <div>
            <button onClick={alternarTema} aria-label="Cambiar tema Leche o Espresso">
              Cambiar tema
            </button>
            {fotografico && (
              <button
                className="pausa-tintas"
                aria-pressed={tintasEnPausa}
                onClick={() => pausarTintas(!tintasEnPausa)}
              >
                Pausar colores
              </button>
            )}
          </div>
        </details>
      </header>
      <main className="escena" data-lugar={lugar} key={lugar}>
        {lugar === 'puerta' ? (
          <>
            <Fachada
              abriendo={abriendo}
              abrir={abrirPuerta}
              entrar={() => ir('entrada')}
            />
            <div className="pie-foto">
              <p className="direccion">Bolívar 954 · Oruro</p>
              <p className="nombre-local">Donde Sanchito</p>
              <p className="indicio">Toca la puerta para entrar</p>
            </div>
          </>
        ) : (
          <>
            {(lugar === 'entrada' || lugar === 'barra') && (
              <Interior barra={lugar === 'barra'} />
            )}
            <div className={fotografico ? 'pie-foto' : 'seccion'}>
              <h1 ref={titulo} tabIndex={-1}>
                {nodos[lugar].titulo}
              </h1>
              {lugar === 'compartir' || lugar === 'conocer' ? (
                <svg viewBox="0 0 320 264" className="dibujo" aria-hidden="true">
                  <path
                    d={dibujos[lugar]}
                    pathLength="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              ) : null}
              {lugar === 'entrada' && (
                <nav className="caminos" aria-label="Plano de la cafetería">
                  {caminos.map((camino) => (
                    <button key={camino} onClick={() => ir(camino)}>
                      {nodos[camino].titulo}
                    </button>
                  ))}
                </nav>
              )}
              {lugar === 'barra' && (
                <button
                  className="texto-accion"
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
                      aria-pressed={nota === detalle}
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
                      onClick={() =>
                        cambiarDetalle(accion + ': el acceso llegará pronto.')
                      }
                    >
                      {accion}
                    </button>
                  ))}
                </div>
              )}
              {lugar !== 'entrada' && (
                <p className="detalle" role="status">
                  {detalle}
                </p>
              )}
            </div>
          </>
        )}
      </main>
      {lugar !== 'puerta' && (
        <footer className="controles">
          <button onClick={() => ir(anterior)}>← Volver</button>
          {lugar !== 'entrada' && (
            <nav className="plano" aria-label="Plano de la cafetería">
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
          )}
        </footer>
      )}
    </div>
  );
}
