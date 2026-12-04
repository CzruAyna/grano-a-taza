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

  return (
    <div
      className="recorrido"
      data-pausa={tintasEnPausa}
      onKeyDown={(evento) => {
        if (evento.key === 'Escape' && lugar !== 'puerta') ir(anterior);
      }}
    >
      <header className="cabecera">
        <button type="button" onClick={() => ir('puerta')}>
          Grano a Taza
        </button>
        <div className="ajustes">
          {(lugar === 'puerta' || lugar === 'entrada' || lugar === 'barra') && (
            <button
              className="pausa-tintas"
              type="button"
              aria-pressed={tintasEnPausa}
              onClick={() => pausarTintas(!tintasEnPausa)}
            >
              <span className="simbolo-pausa" aria-hidden="true">
                {tintasEnPausa ? '▷' : 'Ⅱ'}
              </span>
              <span className="texto-pausa">Pausar colores</span>
            </button>
          )}
          <button
            type="button"
            onClick={alternarTema}
            aria-label="Cambiar tema Leche o Espresso"
          >
            <span aria-hidden="true">☕</span> Cambiar tema
          </button>
        </div>
      </header>
      <main className="escena" data-lugar={lugar} key={lugar}>
        <div className="composicion">
          <h1 ref={titulo} tabIndex={-1}>
            {nodos[lugar].titulo}
          </h1>
          {lugar === 'puerta' ? (
            <div
              className="lamina"
              onAnimationEnd={(evento) => {
                if (abriendo && evento.animationName === 'abrir-hoja') ir('entrada');
              }}
            >
              <Fachada abriendo={abriendo} />
            </div>
          ) : lugar === 'entrada' || lugar === 'barra' ? (
            <div className="lamina">
              <Interior barra={lugar === 'barra'} />
            </div>
          ) : (
            <svg viewBox="0 0 320 264" className="dibujo" aria-hidden="true">
              <path d={dibujos[lugar]} pathLength="1" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          {lugar === 'puerta' && (
            <button className="acento" aria-disabled={abriendo} onClick={abrirPuerta}>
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
