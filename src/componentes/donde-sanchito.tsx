const fachada = '/medios/sanchito-fachada.jpg';
const interior = '/medios/sanchito-barra.webp';

// Coordenadas en la fotografía de referencia de 898 × 1200.
const hojaIzquierda = '291,434 396,439 401,824 298,842';
const hojaDerecha = '396,439 559,445 550,807 401,824';
const vano = '291,434 559,445 550,807 298,842';

function Tintas() {
  return (
    <linearGradient
      id="tintas"
      gradientUnits="userSpaceOnUse"
      x1="250"
      y1="290"
      x2="520"
      y2="820"
      spreadMethod="reflect"
    >
      <stop className="tinta-rosa" />
      <stop offset="1" className="tinta-menta" />
    </linearGradient>
  );
}

export function Fachada({
  abriendo,
  abrir,
  entrar,
}: {
  abriendo: boolean;
  abrir: () => void;
  entrar: () => void;
}) {
  return (
    <div className="fotograma fachada" data-abriendo={abriendo}>
      <svg
        viewBox="0 0 898 1200"
        role="img"
        aria-label="Fachada de Donde Sanchito en Oruro, con su letrero iluminado y la puerta de cinco cristales."
      >
        <defs>
          <Tintas />
          <image
            id="foto-fachada"
            href={fachada}
            width="898"
            height="1200"
            preserveAspectRatio="none"
          />
          <clipPath id="vano">
            <polygon points={vano} />
          </clipPath>
          <clipPath id="izquierda">
            <polygon points={hojaIzquierda} />
          </clipPath>
          <clipPath id="derecha">
            <polygon points={hojaDerecha} />
          </clipPath>
        </defs>
        <use href="#foto-fachada" />
        <g clipPath="url(#vano)">
          <image
            href={interior}
            x="290"
            y="432"
            width="272"
            height="412"
            preserveAspectRatio="xMidYMid slice"
          />
          <g className="hoja izquierda">
            <g clipPath="url(#izquierda)">
              <use href="#foto-fachada" />
            </g>
          </g>
          <g
            className="hoja derecha"
            onAnimationEnd={(evento) => {
              if (abriendo && evento.animationName === 'abrir-derecha') entrar();
            }}
          >
            <g clipPath="url(#derecha)">
              <use href="#foto-fachada" />
            </g>
          </g>
        </g>
        <g className="lineas" aria-hidden="true">
          <path d="m238 375 16-114 54 6 5 76-26 35zM257 338l55 5" />
          <path className="marco" d="m291 434 268 11-9 362-252 35z" />
          <path d="m238 393 360 21M277 94l285 46M311 285l271 27" />
        </g>
      </svg>
      <button
        type="button"
        className="zona-puerta"
        aria-label="Abrir la puerta de Donde Sanchito"
        aria-disabled={abriendo}
        onClick={abrir}
      />
    </div>
  );
}

export function Interior({ barra }: { barra: boolean }) {
  return (
    <div className={'fotograma interior' + (barra ? ' acercamiento' : '')}>
      <svg
        viewBox="0 0 448 576"
        role="img"
        aria-label="Detalle de la barra de Donde Sanchito con faroles, planta, repisas y utensilios."
      >
        <defs>
          <Tintas />
        </defs>
        <image href={interior} width="448" height="576" />
        <g className="lineas" aria-hidden="true">
          <path d="m64 111 137-32m40 92 207-26M28 393l151 3 6 101-156-11M274 257l174-12" />
          <path d="M202 0q7 73 67 105 35 19 85 13m-246 35 139-23" />
        </g>
      </svg>
    </div>
  );
}
