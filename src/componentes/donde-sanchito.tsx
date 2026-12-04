const barrotes = [119, 140, 161, 182, 203];

function Reja({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 7} 133h14v83h-14z M${x} 134v82`} />
      {[150, 174, 198].map((y) => (
        <path key={y} d={`M${x} ${y}c-11-13-8 9 0 4c8 5 11-17 0-4`} />
      ))}
    </g>
  );
}

export function Fachada({ abriendo }: { abriendo: boolean }) {
  return (
    <svg
      viewBox="0 0 320 264"
      className="dibujo edificio"
      aria-hidden="true"
      data-abriendo={abriendo}
    >
      <g className="trazo-local">
        <path d="M12 34 252 20l15 8M19 41l233-14v205M19 41v191M5 233h305M2 246h316M37 233l-21 13M254 232l28 14" />
        <path d="M105 44h111v49H105zM101 94h119v4H101M126 44v49m23-49v49m23-49v49m22-49v49M105 55h111m-111 11h111m-111 11h111m-111 11h111" />
        <path d="M32 50h42v43H32zM53 50v43M32 62h42M32 73h42M32 84h42M24 96h55" />
        <path d="M21 228v-98h48v98M28 183v-46h34v46zM45 137v46M28 152h34m-34 15h34" />
        <path d="M96 229V115h130v114M103 229V124h116v105M96 115h130m-110 0v9m20-9v9m20-9v9m20-9v9m20-9v9m20-9v9" />
        {[134, 151, 168, 185, 202, 219].map((y) => (
          <path key={y} d={`M96 ${y}h7m116 0h7`} />
        ))}
        <path d="M252 232V135l31-15 27 15v97M263 228v-64h38v64m-43-93h49" />
      </g>
      <path className="luz-umbral" d="M104 126h114v102H104z" />
      <g className="hoja hoja-izquierda">
        <path d="M104 126h67v102h-67zM168 186v10" />
        {barrotes.slice(0, 3).map((x) => (
          <Reja x={x} key={x} />
        ))}
      </g>
      <g className="hoja hoja-derecha">
        <path d="M171 126h47v102h-47zM174 186v10" />
        {barrotes.slice(3).map((x) => (
          <Reja x={x} key={x} />
        ))}
      </g>
      <g className="detalle-cereza">
        <path d="m88 74 15-9v30l-15 9zM103 65l18 5v30l-18-5m-15 9 17 5 16-9M105 83q5-10 12-4-2 11-9 11-5 0-3-7zM109 89l5-10" />
        <path d="m229 136 16-4v15l-16 4zM232 139l10-3m-10 7 8-2" />
      </g>
    </svg>
  );
}

export function Interior({ barra = false }: { barra?: boolean }) {
  return (
    <svg viewBox="0 0 320 264" className="dibujo edificio" aria-hidden="true">
      <g className="trazo-local">
        <path d="M18 243V39l168 26 116-24v202M18 243h284M186 65v80M18 39l39-25 245 27" />
        <path d="m31 61 92 15v129l-92 26zM53 65v160m23-156v150m23-145v138M31 98l92 7m-92 30h92m-92 35 92-9m-92 44 92-18" />
        <path d="m192 111 99-17v7l-99 18zM218 78h18l-3 17h-12zm6-4h6m6 8q9-2 5 6l-6 3m22-4h23M190 146l100-11v7l-100 13z" />
        <path d="M222 154h64v36h-64zM237 160v22m15-22v26m15-26v20m-33-1h6m9 4h6m9-4h6" />
        <path d="M153 192h32v48h-32zM153 210h32m-26-10h9m-9 18h9M158 191l-2-18h16l-2 18m-7-18q-3-27-18-28 0 15 18 18m1 9q7-31 19-26-5 13-19 18" />
        {barra ? (
          <path d="M191 239v-32h108v32M195 207v-4h96v4M224 203v-29h36v29M229 185h25m-7 0v7m-8 2h9l-2 7h-5zM268 203v-9h12v9m0-7h5v5h-5" />
        ) : (
          <path d="M196 213q21-12 50 0-21 12-50 0zM208 219v20m26-19v19M196 223h-13v12m-3-4h17m59 3h18m-15-28v33m15-33v33" />
        )}
      </g>
      <g className="detalle-cereza faroles">
        <path d="M145 17v40m-25 14q0-16 25-16t25 16q0 17-25 17t-25-17zM124 64q21-7 42 0m-45 8h48m-44 8q20 7 40 0" />
        <path d="M247 27v22m-24 14q0-15 24-15t24 15q0 15-24 15t-24-15zM228 55q19-7 38 0m-42 8h46m-42 7q19 7 38 0" />
      </g>
      {barra && (
        <path
          className="detalle-cereza vapor-local"
          d="M272 188q-5-5 0-10t0-10m7 19q-5-5 0-10"
        />
      )}
    </svg>
  );
}
