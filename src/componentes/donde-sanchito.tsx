import type { ReactNode } from 'react';
import { Salon } from './salon';

function Grabado({
  caja,
  nombre,
  abriendo,
  children,
}: {
  caja: string;
  nombre: string;
  abriendo?: boolean;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={caja}
      className="grabado"
      data-abriendo={abriendo}
      role="img"
      aria-label={nombre}
    >
      <defs>
        <linearGradient
          id="reflejo"
          x1="0"
          y1="1"
          x2="1"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <stop className="tinta-rosa" />
          <stop offset=".53" className="tinta-marfil" />
          <stop offset="1" className="tinta-menta" />
        </linearGradient>
        <linearGradient
          id="contorno"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="690"
          y2="530"
          spreadMethod="reflect"
        >
          <stop className="tinta-rosa" />
          <stop offset="1" className="tinta-menta" />
        </linearGradient>
        <linearGradient id="cristal" x2="1" y2="1">
          <stop className="tinta-menta" stopOpacity=".65" />
          <stop offset=".55" className="tinta-rosa" stopOpacity=".24" />
          <stop offset="1" className="tinta-rosa" stopOpacity=".62" />
        </linearGradient>
        <pattern id="rayado" width="9" height="9" patternUnits="userSpaceOnUse">
          <path
            d="m-1 1 2-2m-2 11L10-1m-2 12 3-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity=".24"
          />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}

// Cada paño usa el mismo motivo de hierro, ajustado a sus cuatro esquinas.
function Hierro({ matriz }: { matriz: string }) {
  return (
    <g transform={matriz}>
      <rect width="40" height="330" fill="url(#reflejo)" />
      <path fill="url(#rayado)" d="M0 206h40v124H0z" />
      <g className="forja" fill="none">
        <path d="M3 2h34v326H3z M18 3v322 M2 108h35M2 215h35" />
        {[0, 108, 215].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M2 7q5-10 10-2t-5 3m30-1q-5-10-10-2t5 3M3 55 19 9l18 46M3 58l16 46 18-46M18 56c-11-18-22-8-14 2 5 6 11 0 8-4m7 2c10-18 22-8 14 2-6 6-12 0-8-4M18 59c-9 1-8 10 0 13 8-4 9-12 0-13Z" />
          </g>
        ))}
      </g>
    </g>
  );
}

function VentanaAlta({ matriz, panos }: { matriz: string; panos: number }) {
  const ancho = panos * 69;
  return (
    <g transform={matriz}>
      <rect width={ancho} height="166" className="vidrio" />
      {Array.from({ length: panos }, (_, i) => (
        <g key={i} transform={`translate(${69 * i} 0)`}>
          <path d="M4 159V12q18 1 26-4 9-5 19 1l14 5v145z" className="sombra" />
          <path
            d="M4 159V12q18 1 26-4 9-5 19 1l14 5v145M65 2v161"
            className="linea-fina"
          />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M2 ${17 + i * 20}h${ancho - 4}`} className="linea-fina" />
      ))}
      <rect width={ancho} height="166" fill="none" strokeWidth="5" />
      <path d={`M-5 168h${ancho + 12}v9H-5z`} className="madera" />
    </g>
  );
}

export function Fachada({ abriendo }: { abriendo: boolean }) {
  return (
    <Grabado
      caja="0 0 898 1200"
      abriendo={abriendo}
      nombre="Donde Sanchito desde la vereda. Un letrero saliente marca la entrada de cinco cristales con rejas."
    >
      <rect width="898" height="1200" className="cielo" />
      <path className="muro" d="M-6-8h268L656 61l-17 69 9 696L0 900Z" />
      <path fill="url(#rayado)" d="M0 0h181l458 85-16 43-19 7 3 213-30-18-1-188L0 38z" />
      <path
        className="madera"
        d="m179-4 245-1 281 44 3 18-51-8-9 65-19 18-4 639 12 70 18-5-10-723 19-33 2-23L201 5Z"
      />
      <path className="muro" d="m653 292 245 25v490l-242 23z" />
      <path
        className="sombra"
        d="m647 238 38-1 23 11 29-2 21 7 43-4 24 8 47 2 26 9v81l-247-31z"
      />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M${650 + i * 22} ${292 + i * 2.1}q10 0 11 9t13 1l-4 15q-12 3-14-7l-9-1z`}
          className="madera"
        />
      ))}
      <path
        className="linea-fina"
        d="m651 60 247 120M662 76l236 54M797 3q-23 4-27 49l-8 247M658 333l240 28m-194-4 59 52m-52-33 44 35m17 147 1-157m12 3 63-22 18 23M651 758l247-20"
      />
      <path
        className="madera"
        d="M689 349q-1 19-15 25l-2 9 9 376 12-2-13-369q22-12 23-39zM749 554l37-3 1 45-36 3z"
      />
      <path className="linea-fina" d="m755 560 22-1 1 28-22 2zm5 4 11-1v11h-11z" />
      <VentanaAlta matriz="matrix(1 .12 .04 1.16 -109 45)" panos={4} />
      <VentanaAlta matriz="matrix(1 .165 .018 1 279 96)" panos={4} />
      <path
        className="sombra"
        d="M0 386l191 13v33l-22 1 2 377 42 1 9 57-222 35zM233 393l365 20 4 403-47 9-2-22-253 37v18l-52 9-6-414-9-1z"
      />
      <path
        className="madera"
        d="M0 428l142 5 7 388-149 64zM262 435l302 13-9 362-258 34z"
      />
      {Array.from({ length: 8 }, (_, i) => {
        const y = 457 + i * 45;
        return (
          <g key={i} className="ladrillo">
            <path
              d={`M143 ${y}l${i % 2 ? 27 : 47} 2v21l-${i % 2 ? 27 : 47} 1z M${i % 2 ? 261 : 240} ${y + 21}l${i % 2 ? 30 : 51} 1v22h-${i % 2 ? 30 : 51}z M562 ${y - 7}l${i % 2 ? 25 : 38} 1v19l-${i % 2 ? 25 : 38} 2z`}
            />
          </g>
        );
      })}
      <path
        className="linea-fina"
        d="m0 387 191 12M92 392v33m46-30 1 32m95-35 363 20m-310-16 2 40m39-37 1 37m45-34v36m44-34v36m44-34 1 37m42-35v37m40-35v37m19-35v36"
      />
      <Hierro matriz="matrix(1.15 .01 .012 .78 -22 446)" />
      <Hierro matriz="matrix(1.15 .01 .012 .77 26 447)" />
      <Hierro matriz="matrix(1 .01 .012 .76 78 448)" />
      <path className="madera" d="M-8 523h140v6H-8zm0 90 141-3v7l-141 4z" />
      <path className="umbral" d="m295 452 258 6-3 348-252 35z" />
      <g className="hoja hoja-izquierda">
        <path className="madera" d="m295 452 103 3 4 371-104 16z" />
        <Hierro matriz="matrix(.84 .018 .026 1.02 301 459)" />
        <Hierro matriz="matrix(.78 .02 .02 .995 348 462)" />
      </g>
      <g className="hoja hoja-derecha">
        <path className="madera" d="m398 455 156 1-6 351-146 19z" />
        <Hierro matriz="matrix(.73 .013 .018 .975 403 464)" />
        <Hierro matriz="matrix(.64 .012 .019 .953 446 465)" />
        <Hierro matriz="matrix(.68 .011 .016 .927 498 465)" />
      </g>
      <path
        className="linea-fina"
        d="m593 664 45-4 3 70-46 4zm3 5 41 55m-23-60 23 55m-41-30 42 38M0 378l131 8 12 4m126-9 18 49"
      />
      <path className="luminoso" d="m253 261 56 6 4 76-24 36-51-3-3-67z" />
      <path
        className="forja"
        fill="none"
        d="m254 263 3 75 55 5m-55-5-18 37m31-85 8-7 6 4 5-3 12 12-3 5-1 20-28-2 1-18-6-2z"
      />
      <path
        className="madera"
        d="M281 291q-8 9-1 21 3 5 8 1 8-10-1-20-3 8-1 15-7-5-5-17z"
      />
      <path className="luminoso" d="m580 465 32-8-1 29-30 7z" />
      <text x="0" y="0" transform="matrix(.96 -.22 0 1 583 477)" className="rotulo">
        COFFEE
        <tspan x="2" dy="11">
          ZONE
        </tspan>
      </text>
      <path className="acera" d="m-5 901 903-97v153L0 1108Z" />
      <path fill="url(#rayado)" d="m0 1055 898-140v42L0 1108z" />
      <path
        className="linea-fina"
        d="m0 1054 898-141M135 884l19 145 1 47m159-213 115 133 3 34m61-186 141 119 4 35m44-172 140 108 3 35m-542 31L0 1042m456-56 130-21m103-13 109-17"
      />
      <path className="sombra" d="m563 859 44-3 27 15-44 6z" />
      <path
        className="madera"
        d="M24 892q5-45 44-61 21-11 48-11l16-9 10 7 11-2-4 21q4 15-13 27-9 9-26 8-21 17-45 11l-15 10-13-1-11 6z"
      />
      <path
        className="linea-fina"
        d="m114 835 16-14-2 19m5 10 8-7 4 3-8 8m-29 13q-22 10-38 5m-30 15q2-13 13-19m45-30q-18 4-30 17"
      />
    </Grabado>
  );
}

export function Interior({ barra = false }: { barra?: boolean }) {
  return (
    <Grabado
      caja={barra ? '577 34 447 467' : '0 0 1024 576'}
      nombre={
        barra
          ? 'Detalle de la zona de servicio, con las repisas, la cafetera y los utensilios.'
          : 'Interior de Donde Sanchito con ventanal de madera, faroles de papel, planta y nevera.'
      }
    >
      <Salon />
    </Grabado>
  );
}
