function Farol({ matriz }: { matriz: string }) {
  return (
    <g transform={matriz}>
      <ellipse cy="-14" rx="145" ry="132" className="farol" />
      {Array.from({ length: 10 }, (_, i) => {
        const y = -91 + i * 21;
        const ancho = 145 * Math.sqrt(1 - ((y + 14) / 132) ** 2);
        return (
          <path
            key={i}
            d={`M${-ancho} ${y}Q0 ${y + 21} ${ancho} ${y}`}
            className="linea-fina"
          />
        );
      })}
      <path
        className="linea-fina"
        d="M-45-141q-106 133 7 255M26-144q64 158-6 261M94-115q60 138-48 223"
      />
      <ellipse cy="110" rx="34" ry="5" className="madera" />
    </g>
  );
}

function Planta() {
  return (
    <g className="planta">
      <path
        fill="none"
        d="M708 345q-30-72-27-166m27 164q5-60 46-115m-42 102q40-58 55-47m-57 50q-31-58-49-55m19-79q23-15 40-23"
      />
      <path d="M682 196q-28-12-52 7l2 11 8-14 5 16 5-15 9 19 2-17 12 5zM677 192q-9-17-2-26l4 6 3-12 3 27zM685 184q27-26 60-12l-17 1-17 9 6-10-15 11 2-8zM716 218q1-18 12-24-1 17 18 16 15 1 18 26l-10-9-4 19-5-21-10 1-2 12-8-17zM691 312q-23-16-44 8-12-14-6-44 2-19 16-25 11-6 12 11 8-12 19-3 16 17 3 53zM747 279q24-28 64-7l10 13-12-3 5 14-15-9 4 19-12-13-1 16-11-11-5 11-5-20-6-3-5 12-2-15z" />
      <path
        className="linea-fina"
        d="M647 311q13-28 38-47m-32 35 1-22m3 17 19-8m73-7q32-6 56 16"
      />
    </g>
  );
}

export function Salon() {
  return (
    <g>
      <rect width="1024" height="576" className="muro" />
      <path
        fill="url(#rayado)"
        d="m447 0 21 5 8 571h-29zM598 387l24-161 17-16-23 172zM649 131l175-37v16z"
      />
      <path className="madera" d="m464-3 162 43 35 17L856 0z" />
      <path
        className="linea-fina"
        d="m604 0 56 39L797 0M657 42l3 16v276M440 0l11 12v564"
      />
      <path className="vidrio" d="M0 0h440v576H0z" />
      <path
        fill="url(#rayado)"
        d="m0 96 432-62v25L0 135zm6 305 426-212v31L0 438zm82 175 342-224v14L102 576z"
      />
      <g className="madera">
        <path d="M0 0h436l13 9v12L378 1h-44l101 28v8L299 0h-95l228 63v10L169 0z" />
        <path d="M0 8 439 107v13L0 27zm0 145 439 50v12L0 173zm0 169 438-13v12L0 337zm0 164 439-78v14L0 502zm216 90 221-62v12l-183 50z" />
        <path d="M178 0h16l7 576h-17zm101 0h14l5 576h-14zm82 0h14l5 576h-14zm72 0h11l3 576h-11z" />
        <path d="M18-1h71l-4 577H17z" />
      </g>
      <path
        className="linea-fina"
        d="m23 0-1 576m55-576-4 576m112-573 6 569m93-571 7 571m74-566 5 566m-281-536 340 77M85 179l350 34m-350 117 353-14M85 477l350-64"
      />
      <path className="cuadro" d="m682 150 141-21 5 211-144 1z" />
      <path className="sombra" d="m849 256 175-12v160l-172-9z" />
      <path fill="url(#rayado)" d="m854 259 170-12v151l-169-9z" />
      <path
        className="madera"
        d="m639 109 170-39 62 14-193 47-38-9zM817 170l207-27v22l-182 24-25-5z"
      />
      <path
        className="linea-fina"
        d="m641 120 198-44m-18 105 203-28M871 385l1-116 76-8 3 123"
      />
      <g className="metal">
        <path d="m727 57-7 1-3 6 5 16 4-1-3-16 6-1 5 11 19-2 6-22-15-3-19 7zm7 15 17-2 3 12-20 4z" />
        <path d="m740 46 2-4 4-1 1 5zM878 150l42-5-6 10-21 5-6-2zM958 120l44-5-15 30-13 1z" />
        <path d="m949 267 9-6 13-1 10 8-7 8-2 59-8 2-4-60-12-3zm45-7 15-5 11 5 2 8-9 9 3 56-9 2-5-58-9-5z" />
        <path d="m976 367 30-13 11 22-30 15zM1008 356q16-12 15 6l-8 9" />
      </g>
      <Farol matriz="matrix(.55 0 0 .56 596 -12)" />
      <Farol matriz="matrix(1.02 0 0 1.02 924 -1)" />
      <path className="sombra" d="m602 390 188-10 34 25-1 171H604z" />
      <path
        className="nevera"
        d="m604 392 151 3 6 101q1 6-9 6l-147-16zM605 489l155 17 7 70H607zM761 397l40 11 5 168h-39z"
      />
      <path
        className="linea-fina"
        d="m608 400 141 1 4 90-141-11m1 15 137 16m-76-115 101-3m-11 8 20 6m34 7 5 62"
      />
      <path
        className="metal"
        d="M616 458q5-9 18-4l15 6-4 4-23 4-7-4zM618 510q2-6 9-4l23 8-1 6-25-3-6-2z"
      />
      <g className="detalle-local">
        <circle cx="700" cy="464" r="9" />
        <path d="m622 445 2-16 7-5 8 5 4 17zM654 414l11 1v5l-11-1zM667 430l8-2 4 4-4 5-9-2z" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={688 + (i % 3) * 9}
            y={419 + Math.floor(i / 3) * 10}
            width="6"
            height="7"
            rx="1"
          />
        ))}
      </g>
      <path
        className="madera"
        d="m649 318 51 1 13 15-8 56-59-2zM725 297l34-3 10 65-44 4zM740 337l27-3 10 44-36 3z"
      />
      <Planta />
      <path
        className="metal"
        d="M622 359q10-8 23-3l3 27q-3 12-25 5zM703 366l18-2 5 30-23 1z"
      />
      <path
        className="linea-fina"
        d="m628 371 14-1m-13 5 13-1m86-61 23-2m-21 8 19-1m-18 7 10-1M651 382l46 2"
      />
      <path
        className="madera"
        d="M869 392q-2 34-14 46l-10-6q-1 48 14 75 34 27 102 9l32-22-18-73-14 2-10-27-2 5 4 29q-30 32-70 12l-14-9z"
      />
      <path className="linea-fina" d="M871 427q9 30 30 31m36 0 25-20m-87 69q37 13 77 0" />
    </g>
  );
}
