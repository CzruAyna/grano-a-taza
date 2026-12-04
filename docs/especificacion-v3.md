# grano-a-taza — versión 3: "Entras y te mueves"

> **Este documento reemplaza a los anteriores.** Qué cambió:
> 1. **No hay scroll.** La web es una película en la que **te mueves**: arrastras para mirar alrededor (360°) y tocas puntos para ir de un lugar a otro.
> 2. **Todo empieza en una foto de tu puerta.** Se abre, entras, y estás en el interior de la cafetería.
> 3. **Desde el interior eliges entre tres caminos:** izquierda = **Compartir** café, derecha = **Conocer** el mundo del café, al fondo = **La cafetería** (la barra, el barista).
> 4. **Las fotos se "dibujan" con líneas** (estilo Vivus) y luego aparece la foto. Vapor, tazas, lámpara y pizarra responden al toque.
> 5. **Paleta de 3 tonos** (negro, blanco y un color de acento) con **modo Leche** y **modo Espresso**.
> 6. **Texto mínimo:** máximo 8 palabras por pieza visible. Frases cotidianas de cafetería.
>
> Idioma: código, ramas, PR y documentación en español. Repositorio: `grano-a-taza`.

---

## 1. La idea en una frase

**Empujas la puerta de una cafetería pequeña con mucha personalidad, entras y te mueves por ella como en una película: miras, tocas, eliges adónde ir.**

### Principios
- **Película, no página.** Sin scroll: arrastrar, tocar, mover.
- **Cafetería pequeña, mucha personalidad.** Muchos detalles tocables: lámpara, tazas, pizarra, plantas, cuadros.
- **Poco texto.** Lo que se cuenta, se muestra.
- **Líneas + fotografía.** El dibujo se traza y la foto aparece: identidad visual propia.
- **El interior debe parecerse a tu local real.** La IA solo ayuda a completar o unir fotos reales; no inventa un lugar distinto del que visitarán los clientes.

---

## 2. Mapa de la experiencia

```
                        ┌─────────────────────────────────────┐
     IZQUIERDA          │                                     │          DERECHA
     COMPARTIR  ◄───────┤        INTERIOR (entrada)           ├───────►  CONOCER
     (trueque)          │                                     │          (mundo del café)
                        └──────────────────┬──────────────────┘
                                           │ al fondo
                                           ▼
                                  LA CAFETERÍA (la barra,
                                  el barista, la máquina)
                                           ▲
                                           │ la puerta se abre
                               FOTO DE LA PUERTA (inicio)
```

### Los lugares ("nodos")

| Nodo | Qué es | Qué ocurre |
|---|---|---|
| **N0 · Puerta** | Foto real de tu puerta | Se dibuja con líneas, aparece la foto, la tocas y se abre |
| **N1 · Entrada** | Panorama del interior | Miras alrededor; tres puntos de salida: izquierda, derecha y fondo |
| **N2 · La barra** | Panorama del fondo (la cafetería) | Barista, cafetera, vapor, tazas; frases del día a día |
| **N3 · Compartir** | Rincón izquierdo | Dos acciones: **"Tengo café"** y **"Busco café"** (trueque sencillo) |
| **N4 · Conocer** | Rincón derecho | Mundo del café de especialidad (rueda de sabores, historia, tuestes) |
| **N5 · Tostador** (futuro) | Cuando abras la tostaduría | Se agrega como un nodo más, sin rehacer nada |

### Cómo te mueves
- **Arrastrar** (ratón o dedo) para mirar alrededor. Inercia suave.
- **Tocar un punto** (una línea que late) para ir a otro lugar: la cámara gira, se acerca y entras.
- **Plano en miniatura** (esquina): un dibujo de líneas de la cafetería con puntos; tocas uno para saltar a ese lugar.
- **Botón "Volver"** siempre visible.
- **Teclado:** flechas para mirar, Enter para entrar al punto enfocado, Esc para volver.
- **Giroscopio** opcional en el teléfono (botón "Mover con el teléfono"; en iOS pide permiso).
- La rueda del ratón solo hace un **ligero acercamiento**; la página no se desplaza.

---

## 3. Contenido de cada zona

### 3.1 La puerta (inicio)
- Foto de tu puerta. Se dibuja con líneas, aparece la foto, y una sola palabra: **"Empuja."**
- Al tocar: suena la campanilla, las hojas se abren, entra la luz cálida, la cámara avanza y quedas en la entrada.

### 3.2 La cafetería (fondo): "te adentras"
- Muestra **al barista en su lugar**, con la cafetera que tienes, preparando. Sin rostros salvo con permiso del equipo.
- El barista aparece como **clip corto en bucle** (5–8 s) dentro de un marco dibujado con líneas; primero se traza el dibujo y luego la imagen cobra vida.
- **Vapor** sobre las tazas, dibujado con líneas onduladas que suben.
- **Frases cotidianas** (máx. 8 palabras) como globos de conversación que aparecen al tocar la barra o al azar cada cierto tiempo. Ejemplos de tono:
  - *"Un cortado, por favor."*
  - *"¿Lo de siempre?"*
  - *"Hoy huele a lluvia y café."*
  - *"Cuidado, está caliente."*
  - *"¿Con leche o sin leche?"*
  - *"El primer sorbo es el mejor."*
  - *"Mesa para dos, junto a la ventana."*
  - *"Aquí, el tiempo va despacio."*
- Al fondo, un pequeño panel: **dirección, horario y mapa** dibujado con líneas.

### 3.3 Conocer (derecha): el mundo del café de especialidad
Enfoque **de especialidad, no comercial.** Todo visual e interactivo, sin recetas ni calculadoras.

| Pieza | Qué es |
|---|---|
| **Rueda de sabores** | Se dibuja con líneas; al tocar un sector se enciende y muestra 1–3 palabras ("cítrico", "chocolate", "floral") |
| **Historia del café** | Línea de tiempo dibujada: cuatro o cinco hitos, una frase corta cada uno |
| **Tuestes** | Cuatro granos (claro → oscuro); al tocar uno, una palabra de lo que aporta |
| **Del grano a la taza** | Ilustración de líneas: cereza → grano verde → tostado → molido → taza |
| **Origen y proceso** | Tres tarjetas visuales: altitud, variedad y proceso (lavado, natural, honey), una frase corta cada una |
| **Los más compartidos** | Rincón pequeño con **los cafés más compartidos de la comunidad**. Se **oculta hasta que haya al menos 5 cafés reales**; no se muestran datos de ejemplo como si fueran reales |

### 3.4 Compartir (izquierda): trueque sencillo
Dos botones grandes: **"Tengo café"** y **"Busco café"**. Para continuar hace falta cuenta (Google o correo); el resto de la web es pública.

Flujo simplificado (cuatro estados):
1. **Publico** un lote: foto, origen (opcional), tueste, tipo (marca / casero / producción propia / grano verde tostado por mí), cantidad **< 1 kg**.
2. **Alguien lo pide** ofreciendo un lote suyo (trueque café por café).
3. **Acuerdan** en un chat privado; al aceptar ambos se revelan las direcciones. Cada uno gestiona y paga su envío.
4. **Enviado → recibido → opinión** (veredicto de calidad del grano + hasta 3 notas).

**Regalos:** solo en eventos (cumpleaños, Navidad, eventos locales); quien regala puede pedir una opinión.

---

## 4. Diseño visual

### 4.1 Paleta de 3 tonos
Los colores principales son **blanco y negro**; el tercero es un **acento** que destaca sobre el dibujo (lo que late, lo que se enciende, el vapor, los botones).

| Opción | Negro | Blanco | Acento | Sensación |
|---|---|---|---|---|
| **A · Rosa cereza** ⭐ | `#120E0C` | `#F4EEE6` | `#FF5C8A` | Moderna, con guiño a la cereza del café; el rosa resalta mucho sobre el trazo |
| B · Ámbar tostado | `#120E0C` | `#F4EEE6` | `#F2A93B` | Cálida y clásica, recuerda al tueste |
| C · Menta | `#120E0C` | `#F4EEE6` | `#7CF0B5` | Fresca y gráfica, contraste fuerte con el negro |

Se recomienda la **A**. Reglas: el acento solo en lo interactivo y en los toques de énfasis (nunca grandes superficies); en modo Leche el acento se oscurece (`#E23A6C` en la opción A) para mantener contraste legible; los textos pequeños no van en acento; verificar contraste AA.

### 4.2 Modo Leche y modo Espresso
Botón visible (arriba a la derecha) con un icono de taza.

| Elemento | Modo Espresso (noche) | Modo Leche (día) |
|---|---|---|
| Fondo de interfaz | Negro | Blanco hueso |
| Líneas y texto | Blanco hueso | Negro |
| Acento | `#FF5C8A` | `#E23A6C` |
| Panoramas | Con un ligero velo de color cálido y viñeta oscura | Más luminosos, velo claro |

- Por defecto sigue la preferencia del sistema; se guarda la elección.
- Si más adelante tomas fotos de noche del local, se pueden sumar **panoramas nocturnos**.
- Tocar la **lámpara** enciende un resplandor cálido en la escena (efecto de ambiente, independiente del modo).

### 4.3 Tipografía
- Títulos y palabras clave: **Fraunces**.
- Interfaz: **Inter**.
- Pizarra y globos de conversación: una tipografía manuscrita como **Caveat**.

### 4.4 Reglas de texto
- **Máximo 8 palabras** por pieza visible; pocas piezas por pantalla.
- Etiquetas de puntos: **1–3 palabras**.
- El conocimiento (rueda, historia, tuestes) se transmite con **dibujo e interacción**, no con párrafos.

---

## 5. Cómo se hace: método paso a paso

### 5.1 Arquitectura: un visor y un archivo de "nodos"

Todo el recorrido se describe en un archivo de datos. Añadir un lugar nuevo (la tostaduría, por ejemplo) es añadir una entrada, sin tocar el motor.

`src/datos/nodos.json`
```json
{
  "puerta": { "tipo": "puerta", "siguiente": "entrada" },
  "entrada": {
    "panorama": "/medios/panoramas/entrada",
    "giroInicial": 0,
    "enlaces": [
      { "hacia": "compartir", "yaw": -90, "pitch": -5, "etiqueta": "Compartir" },
      { "hacia": "conocer",   "yaw":  90, "pitch": -5, "etiqueta": "Conocer" },
      { "hacia": "barra",     "yaw":   0, "pitch":  0, "etiqueta": "La cafetería" }
    ]
  },
  "barra":     { "panorama": "/medios/panoramas/barra",     "enlaces": [{ "hacia": "entrada", "yaw": 180, "pitch": 0, "etiqueta": "Volver" }] },
  "compartir": { "panorama": "/medios/panoramas/compartir", "enlaces": [{ "hacia": "entrada", "yaw": 90,  "pitch": 0, "etiqueta": "Volver" }] },
  "conocer":   { "panorama": "/medios/panoramas/conocer",   "enlaces": [{ "hacia": "entrada", "yaw": -90, "pitch": 0, "etiqueta": "Volver" }] }
}
```
(Convención: `yaw` positivo = hacia la derecha; `pitch` positivo = hacia arriba.)

### 5.2 Cómo se obtienen los panoramas (a partir de tus fotos)

Un panorama es **una imagen 2:1** (equirectangular) que el visor envuelve en una esfera.

**Camino 1 — Fotos reales unidas (el mejor resultado)**
1. Párate en el centro de cada zona, con el teléfono en **modo gran angular (0,5×)**.
2. Gira sobre tu eje sacando una foto cada ~30° con **30–40 % de solapamiento**; añade 2 fotos hacia arriba y 2 hacia abajo.
3. Une con un programa de panoramas (Hugin es gratuito; el modo panorama del teléfono sirve para pruebas).
4. Resultado: imagen maestra 2:1 de 8192×4096.

**Camino 2 — A partir de las fotos que ya tienes (el que usarás de momento)**
Con las fotos disponibles se **compone y completa** el panorama con una herramienta de IA que sepa extender imágenes (la elección de herramienta la vemos cuando pases las fotos; verifica su licencia comercial). Reglas:
- El resultado **debe parecerse a tu local real** (muebles, colores, decoración).
- Revisar visualmente cada zona en busca de artefactos (objetos deformes, texto ilegible) y corregirlos o cubrirlos.
- Anotar en `CREDITOS.md` qué zonas fueron generadas o completadas con IA.

**Camino 3 — Panorama parcial (si las fotos solo cubren ~180°)**
El visor puede **limitar el giro** (por ejemplo yaw de −90° a +90° y pitch de ±30°): se ve como una mirada hacia el frente sin esfera completa. Es una solución válida mientras llegan más fotos.

**Exportación y peso**
```bash
# Escritorio: 4096x2048
ffmpeg -i entrada-maestra.jpg -vf scale=4096:2048 -c:v libwebp -quality 78 entrada-4096.webp
# Móvil: 2048x1024
ffmpeg -i entrada-maestra.jpg -vf scale=2048:1024 -c:v libwebp -quality 75 entrada-2048.webp
```
Memoria decodificada de una imagen 4096×2048 ≈ 33 MB: **máximo 2 panoramas en memoria a la vez** (el actual y el siguiente); el anterior se libera (`dispose`) tras la transición. Se precarga solo el destino de los enlaces visibles.

### 5.3 El visor panorámico (código de partida)

Archivo: `src/componentes/VisorPanoramico.tsx` (versión inicial; el PR-04 completa inercia, límites de giro, giroscopio, precarga y liberación de memoria).

```tsx
'use client';

import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { DoubleSide, MathUtils, PerspectiveCamera, TextureLoader } from 'three';
import { MutableRefObject, useRef } from 'react';

export type Vista = { yaw: number; pitch: number; fov: number };
type Enlace = { hacia: string; yaw: number; pitch: number; etiqueta: string };

const RADIO = 50;

// Convierte ángulos (yaw: derecha+, pitch: arriba+) a posición sobre la esfera
export function posicionDesdeAngulos(yaw: number, pitch: number, radio = RADIO): [number, number, number] {
  const y = MathUtils.degToRad(yaw);
  const p = MathUtils.degToRad(pitch);
  return [radio * Math.sin(y) * Math.cos(p), radio * Math.sin(p), -radio * Math.cos(y) * Math.cos(p)];
}

function Esfera({ url }: { url: string }) {
  const textura = useLoader(TextureLoader, url);
  // scale -1 en x evita ver la imagen en espejo desde dentro de la esfera
  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[RADIO * 2, 64, 40]} />
      <meshBasicMaterial map={textura} side={DoubleSide} />
    </mesh>
  );
}

function Camara({ vista }: { vista: MutableRefObject<Vista> }) {
  const { camera } = useThree();
  useFrame(({ clock }) => {
    const v = vista.current;
    const respiracion = Math.sin(clock.elapsedTime * 0.6) * 0.25; // leve "respiración" de cámara
    camera.rotation.order = 'YXZ';
    camera.rotation.y = MathUtils.degToRad(-v.yaw);                // derecha positiva
    camera.rotation.x = MathUtils.degToRad(v.pitch + respiracion);
    (camera as PerspectiveCamera).fov = v.fov;
    camera.updateProjectionMatrix();
  });
  return null;
}

export function VisorPanoramico({
  panorama, enlaces, vista, alTocarEnlace,
}: {
  panorama: string;
  enlaces: Enlace[];
  vista: MutableRefObject<Vista>;
  alTocarEnlace: (e: Enlace) => void;
}) {
  const arrastrando = useRef<{ x: number; y: number } | null>(null);

  return (
    <div
      className="h-screen w-screen touch-none overflow-hidden"
      onPointerDown={(e) => (arrastrando.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={() => (arrastrando.current = null)}
      onPointerMove={(e) => {
        if (!arrastrando.current) return;
        const sensibilidad = vista.current.fov / 900;
        vista.current.yaw -= (e.clientX - arrastrando.current.x) * sensibilidad * 10;
        vista.current.pitch = MathUtils.clamp(
          vista.current.pitch + (e.clientY - arrastrando.current.y) * sensibilidad * 10, -60, 60);
        arrastrando.current = { x: e.clientX, y: e.clientY };
      }}
    >
      <Canvas camera={{ fov: 75, position: [0, 0, 0.01] }} dpr={[1, 2]}>
        <Camara vista={vista} />
        <Esfera url={panorama} />
        {enlaces.map((e) => (
          <Html key={e.hacia} position={posicionDesdeAngulos(e.yaw, e.pitch)} center>
            <button className="punto-enlace" onClick={() => alTocarEnlace(e)}>{e.etiqueta}</button>
          </Html>
        ))}
      </Canvas>
    </div>
  );
}
```
> Nota: la orientación inicial de cada panorama depende de cómo se unió la imagen; en el PR-04 se calibra `giroInicial` por nodo con una herramienta de ajuste en el laboratorio.

### 5.4 El "vuelo" entre lugares (transición tipo película)

Al tocar un punto: la cámara gira hacia él, se acerca (zoom), un fundido corto cambia el panorama y la cámara se asienta en el nuevo lugar. Duración total ≈ 2,5 s.

```ts
import gsap from 'gsap';

export function volarA(destino: Enlace, ctx: ContextoVisor) {
  const tl = gsap.timeline();
  tl.to(ctx.vista, { yaw: destino.yaw, pitch: destino.pitch, duration: 0.9, ease: 'power2.inOut' })
    .to(ctx.vista, { fov: 45, duration: 1.0, ease: 'power2.in' }, '<0.3')   // acercamiento
    .to(ctx.velo, { opacity: 1, duration: 0.35 })                            // fundido corto
    .add(() => ctx.cambiarNodo(destino.hacia))                               // cambia el panorama
    .set(ctx.vista, { fov: 100 })                                            // arranca "abierto"
    .to(ctx.velo, { opacity: 0, duration: 0.5 })
    .to(ctx.vista, { fov: 75, duration: 0.9, ease: 'power2.out' }, '<');     // se asienta
  return tl;
}
```
Detalles que lo hacen sentir como cine: un **desenfoque ligero** durante el fundido, **sonido de pasos y ambiente** que cambia por lugar, y la **respiración** de cámara en reposo (ya incluida).

### 5.5 La puerta que se abre (con una sola foto)

**Preparar la foto (una vez)**
1. Foto **frontal** de la puerta, de día, sin deformación. Si tiene dos hojas, con las dos cerradas.
2. En **Photopea** (gratis, en el navegador) o Photoshop, separar en capas:
   - **Marco** (con el hueco de la puerta transparente).
   - **Hoja izquierda** y **hoja derecha** (o una sola hoja).
3. Exportar cada capa como PNG/WebP con transparencia.
4. Detrás va el panorama de la **entrada**, desenfocado al inicio.

**Animación (GSAP + CSS 3D)**
```ts
// El contenedor necesita: perspective: 1200px
const tl = gsap.timeline();
tl.to(hojaIzq, { rotateY: -75, transformOrigin: 'left center',  duration: 1.6, ease: 'power3.inOut' }, 0)
  .to(hojaDer, { rotateY:  75, transformOrigin: 'right center', duration: 1.6, ease: 'power3.inOut' }, 0)
  .to(luzCalida, { opacity: 1, duration: 1.2 }, 0.3)              // la luz entra
  .to(escenaPuerta, { scale: 1.25, duration: 2, ease: 'power2.in' }, 0.4) // la cámara avanza
  .to(fondoPanorama, { filter: 'blur(0px)', duration: 1.4 }, 0.4)  // el interior se enfoca
  .to(escenaPuerta, { opacity: 0, duration: 0.6 }, 1.6);           // pasamos al visor
```
Si la puerta es de **una hoja**, se anima solo una (`rotateY: -80`, origen a la izquierda o a la derecha según las bisagras).

### 5.6 Líneas que dibujan la fotografía (estilo Vivus)

**A. Conseguir el dibujo (SVG de trazos)**
| Camino | Cómo | Resultado |
|---|---|---|
| **Vectorizar** | Inkscape (Trazar mapa de bits) o Illustrator (Calco de imagen) con ajuste de **bordes/contornos** | Rápido; luego hay que limpiar |
| **Dibujar a mano sobre la foto** ⭐ | En Figma o Illustrator, con la pluma, calcando los contornos importantes | Más elegante y con pocas líneas |
| Híbrido | Vectorizar y luego borrar el ruido a mano | Equilibrado |

Reglas del SVG: **solo trazos, sin rellenos** (`fill: none`); entre **150 y 800 trazos** por imagen; `vector-effect="non-scaling-stroke"`; ancho de línea 1,5–2,5 px; unir segmentos cortos.

**B. Animarlo**

Utilidad propia con GSAP (sin dependencia extra); la librería **Vivus** es una alternativa ligera, sin dependencias, con modos `delayed`, `sync` y `oneByOne` (este último da la mejor impresión de dibujo en vivo).

`src/lib/dibujarTrazos.ts`
```ts
import gsap from 'gsap';

export function dibujarTrazos(svg: SVGSVGElement, duracion = 3, escalonado = 0.004) {
  const trazos = Array.from(
    svg.querySelectorAll<SVGGeometryElement>('path, line, polyline, circle, ellipse')
  );
  trazos.forEach((t) => {
    const largo = t.getTotalLength();
    t.style.strokeDasharray = `${largo}`;
    t.style.strokeDashoffset = `${largo}`;
  });
  return gsap.to(trazos, { strokeDashoffset: 0, duration: duracion, ease: 'power1.inOut', stagger: escalonado });
}
```

**C. Del dibujo a la foto (la secuencia)**
```ts
const tl = gsap.timeline();
tl.add(dibujarTrazos(svg, 3))                          // 1) se traza el dibujo
  .to(foto, { opacity: 1, duration: 1.2 }, '-=0.8')     // 2) la foto aparece debajo
  .to(svg, { opacity: 0.25, duration: 0.8 }, '<');      // 3) las líneas quedan como "firma"
```

**D. Dónde se usa**
- La **puerta** al inicio.
- El **marco del barista** (se dibuja y luego cobra vida el clip).
- El **vapor** de las tazas (líneas onduladas que suben, en bucle).
- La **rueda de sabores**, la **línea de tiempo** y el **plano en miniatura**.
- El **mapa** de ubicación.

**E. Rendimiento:** animar `stroke-dashoffset` de cientos de trazos es costoso. Limitar trazos, no animar más de un dibujo grande a la vez y, en nivel Bajo, mostrar el dibujo ya trazado sin animación.

### 5.7 Interacciones al tocar

| Objeto | Qué pasa |
|---|---|
| **Taza** | El vapor se intensifica un instante y suena un tintineo |
| **Lámpara** | Se enciende un resplandor cálido sobre la escena (y un clic suave) |
| **Pizarra del día** | La frase cambia y se "escribe" con efecto de tiza (revelado de izquierda a derecha) |
| **Cafetera / barra** | Aparece un globo con una frase cotidiana; el barista hace un gesto (clip corto) |
| **Campanilla** | Suena al abrir la puerta (y si tocas la puerta de salida) |
| **Plantas, cuadros** | Un pequeño brillo de acento y una palabra (ej.: *"Tranquilidad."*) |

Cada objeto tocable es un **punto interactivo** definido en `nodos.json` (posición angular + tipo + recurso), igual que los enlaces.

### 5.8 Niveles de calidad y respaldo sin efectos

| Nivel | Dispositivo | Qué cambia |
|---|---|---|
| **Alto** | PC y tablets potentes | Panoramas 4096, trazos animados, vapor y respiración de cámara |
| **Medio** | Teléfonos medios | Panoramas 2048, menos trazos animados |
| **Bajo** | Gama baja o ahorro de batería | Panoramas 2048, dibujos ya trazados (sin animar), sin respiración |
| **Simple** | Sin WebGL, `prefers-reduced-motion` o decisión del usuario | **Modo simple**: tres tarjetas grandes (Compartir · Conocer · La cafetería) con fotos y la información en HTML normal |

- El **modo simple** también sirve para **buscadores y lectores de pantalla**: el contenido real (horario, dirección, qué es cada zona) existe como HTML aunque el visor sea un canvas.
- Selector manual visible: **"Efectos: completos / ligeros / ninguno"**.

### 5.9 Sonido (apagado por defecto)
- Botón visible de sonido. Los navegadores solo permiten audio tras un toque del usuario.
- Capas: calle suave → campanilla al abrir → ambiente de interior → molino y vapor en la barra → tintineo de tazas → tiza en la pizarra → pasos entre lugares.
- Cada sonido corto < 200 KB; el ambiente < 1 MB (AAC/MP3 a ~128 kbps).

### 5.10 Pantalla de carga
Una **taza dibujada con líneas que se llena** mientras un contador sube de 0 % a 100 %. Mide la carga real de lo necesario para empezar (capas de la puerta + el panorama de la entrada).

### 5.11 Reglas de rendimiento
- Dos panoramas como máximo en memoria; liberar el anterior.
- Solo animar `transform`, `opacity` y trazos limitados.
- Objetivos: **Lighthouse móvil ≥ 85**, **LCP < 2,5 s**, ≥ 30 FPS en gama baja.
- Contenido esencial siempre en HTML real (modo simple).

### 5.12 Verificación de cada lugar
1. Se puede mirar alrededor con ratón, dedo, teclado y (opcional) giroscopio.
2. Los puntos son visibles y tocables en pantallas pequeñas.
3. El vuelo de entrada y de regreso no deja saltos.
4. Se ve bien en **PC, tablet y teléfono** (capturas o video en el PR).
5. Con "ninguno" y con movimiento reducido funciona el modo simple.
6. Respeta el presupuesto de peso y memoria (comprobado en el CI).

---

## 6. Producción de medios

| Medio | Quién | Cuándo |
|---|---|---|
| **Fotos** (puerta, interior, barra, detalles) | Tú | Ahora; ya tienes algunas y las pasarás |
| **Clip del barista** y **vapor** | Tú, con el teléfono | Después de las fotos |
| **Panoramas** | A partir de tus fotos (camino 2) y, más adelante, panoramas reales | Con las fotos que pases |
| **Sonido** | Tú lo grabas e intentas editarlo; si no, bibliotecas libres | Después de las escenas |
| **Modelos 3D** (grano, tazas) | Más adelante, opcional | Fase posterior |

**Fotos que hacen falta:** puerta frontal (de día, sin deformación), interior desde el centro hacia cada lado, barra y máquina, cafetera y molino, tazas, lámpara, pizarra, plantas y cuadros (detalles con personalidad), la ventana y la luz, y granos en macro para la sección Conocer.

**Clips:** barista preparando (5–8 s, sin rostros salvo con permiso), vapor saliendo (5 s, cámara lenta, fondo oscuro), vertido o extracción (5 s). Horizontal y vertical; mínimo 1080p; cámara fija o movimiento lentísimo; originales sin comprimir.

**Sonido a grabar:** calle, campanilla, ambiente de interior (20–40 s), molino, vapor, taza sobre platillo, tiza. Editar con Audacity (gratis).

**Organización:** originales pesados **fuera de GitHub** (tu disco o nube con copia). En el repo solo los optimizados. Cada pieza en `CREDITOS.md` (autor: tú / IA / tercero; licencia).

**Desarrollo sin esperar:** el desarrollador usa imágenes de marcador hasta que lleguen las reales (PR-04).

---

## 7. Comunidad: reglas y seguridad (resumen)

- Solo personas consumidoras; las empresas no venden ni publican. Menos de 1 kg por intercambio (500 g por defecto, configurable). Sin dinero en la plataforma. Cada quien paga y gestiona su envío y cumple la normativa de aduanas de su país.
- Dirección cifrada (AES-256-GCM); se revela solo con la aceptación de ambos y se oculta a los 15 días.
- Perfil detallado privado; el público es una descripción sencilla aprobada por el usuario.
- **Veredictos de calidad del grano (sin estrellas):** Cereza Madura · Grano Noble · Grano Honesto · Grano Cansado · Grano con Defectos.
- **Asistente de IA** (gratuito, propio, modelo abierto en Docker con Ollama y cola de trabajos; si está apagado la web sigue funcionando): propone veredicto y notas, normaliza el vocabulario de cada persona, mantiene un perfil privado (ver, corregir, borrar o desactivar), reconoce cafés, recomienda y ayuda a moderar.
- **Marcas observadoras:** cuenta de solo lectura verificada, solo resultados agregados y comentarios anónimos con mínimo de opiniones. No publican ni escriben.
- Seguridad: Google o enlace por correo, 2FA opcional, cabeceras CSP/HSTS, límite de peticiones, validación con Zod, fotos sin EXIF, descarga y borrado de datos propios, revisión OWASP Top 10.

---

## 8. Tecnologías y requisitos

| Capa | Tecnología |
|---|---|
| Web | Next.js (App Router) + TypeScript + Tailwind |
| Visor | React Three Fiber + Three.js + Drei |
| Animación | GSAP + `@gsap/react` (`useGSAP`); Vivus opcional |
| SVG | Figma / Illustrator / Inkscape para el dibujo de trazos |
| Medios | ffmpeg, Photopea, Hugin (opcional), Audacity |
| Comunidad | Auth.js (Google + correo), PostgreSQL (Neon/Supabase) + Prisma, Zod, Cloudinary, Resend |
| IA | Ollama + modelo abierto pequeño (Qwen 3 o Gemma 3), embeddings, Docker |
| Pruebas / CI | Vitest, Playwright, GitHub Actions |
| Hosting | Vercel (plan gratuito para empezar) |

Requisitos: Git, cuenta de GitHub, Node.js 22 LTS, pnpm, VS Code, ffmpeg, Docker Desktop (más adelante, para la IA). **Verifica la licencia vigente de GSAP y de cualquier herramienta de IA antes de uso comercial.**

---

## 9. Crear el repositorio

1. En GitHub: **New repository** → `grano-a-taza` → Public (o privado hasta v0.1). **Sin** README, .gitignore ni licencia.
2. `git clone https://github.com/TU_USUARIO/grano-a-taza.git && cd grano-a-taza`
3. Ejecuta el **PR-01** (se sube directo a `main`).
4. `git checkout -b desarrollo && git push -u origin desarrollo`
5. En **Settings → Branches** protege `main` y `desarrollo`: exigir PR y CI verde.
6. Cada PR: `git checkout desarrollo && git pull && git checkout -b <rama>` → trabajar → push → abrir PR hacia `desarrollo`.

**`.gitignore` esencial**
```
node_modules/
.next/
.env*
!.env.ejemplo
*.log
coverage/
medios-originales/
trabajador-ia/modelos/
```

**Licencia propietaria (repositorio visible).** Texto base para `LICENCIA` (conviene revisión legal; yo no soy abogado):
```
Copyright (c) 2026 [TITULAR]. Todos los derechos reservados.
Se permite únicamente visualizar este contenido en GitHub. Queda prohibido, sin
autorización previa y por escrito: usar, copiar, modificar, publicar, distribuir,
sublicenciar, vender o crear obras derivadas, total o parcialmente.
Los recursos de terceros conservan sus licencias (ver CREDITOS.md).
EL CONTENIDO SE PROPORCIONA "TAL CUAL", SIN GARANTÍAS.
Contacto: [correo]
```

**README inicial (resumen):** nombre, una frase ("Empuja la puerta y entra a la cafetería"), estado en desarrollo, estructura (`src/app`, `src/componentes`, `src/datos/nodos.json`, `src/lib`, `scripts`, `public/medios`, `docs`), licencia.

### Ramas y commits
`main` · `desarrollo` · `funcion/…` · `escena/…` (cada lugar) · `arreglo/…` · `experimento/…` · `version/…`.
Commits en español: `func:`, `escena:`, `arreglo:`, `docs:`, `prueba:`, `refactor:`.

### Prompt base para una IA de programación
```
Eres el desarrollador de "grano-a-taza". Usa grano-a-taza-v3.md como especificación.
Todo en español (código, nombres, comentarios, docs). Implementa el PR-[NN] "[TÍTULO]" en la
rama [RAMA]. Respeta su alcance y su criterio de terminado. La web NO usa scroll: es un visor
panorámico con nodos definidos en nodos.json (sección 5). Respeta la paleta de 3 tonos y los
modos Leche/Espresso, el máximo de 8 palabras por texto visible, el modo simple como
alternativa, los presupuestos de memoria y peso, y el contenido esencial en HTML real.
No toques archivos fuera del alcance. Entrega: archivos creados o modificados, cómo probarlo
y la descripción del PR con su lista de comprobación.
```

---

## 10. Plan de PR (29 PR)

> Cada PR deja algo **visible y comprobable**. Los visuales adjuntan capturas o video en PC, tablet y teléfono.

### Fase A · Base (PR-01 a PR-03)

**PR-01 · Repositorio listo** — `main` (directo)
- Entrega: README, LICENCIA, CREDITOS.md, .gitignore, .editorconfig, `docs/` (visión, este plan, mapa de experiencia), plantillas de PR e issues, CODEOWNERS, CONTRIBUIR.md, SECURITY.md.
- Terminado cuando: todo está en `main` y la plantilla de PR aparece al abrir uno.

**PR-02 · Proyecto técnico completo** — `funcion/proyecto-base`
- Entrega: Next.js + TypeScript + Tailwind; ESLint + Prettier + Husky; Vitest y Playwright con una prueba de ejemplo; GitHub Actions (lint, tipos, pruebas, compilación); Dependabot; variables de entorno validadas con Zod; despliegue en Vercel con vista previa por PR; versión `v0.0.1`.
- Terminado cuando: el CI está verde y cada PR genera URL de vista previa.

**PR-03 · Sistema de diseño** — `funcion/diseno-base`
- Entrega: los 3 tonos con opción A (y B y C intercambiables por variable), modos **Leche** y **Espresso** con botón y memoria de la elección, tipografías (Fraunces, Inter, Caveat), botones, etiqueta de punto interactivo (la línea que late), globo de conversación, pantalla de prueba de componentes.
- Terminado cuando: cambiar de modo o de acento recolorea toda la interfaz sin recargar y el contraste cumple AA.

### Fase B · Motor inmersivo (PR-04 a PR-07)

**PR-04 · Visor panorámico** — `funcion/visor-panoramico`
- Entrega: `VisorPanoramico` completo (esfera, arrastre con inercia, límites de giro para panoramas parciales, giroscopio opcional con permiso en iOS, zoom ligero con la rueda, "respiración" de cámara), puntos interactivos con `Html` de Drei, lectura de `nodos.json`, **imágenes de marcador** para todos los nodos, calibración de `giroInicial` en una página de laboratorio, precarga del destino y liberación (`dispose`) del panorama anterior, `scripts/generar-panoramas` (maestro → 4096 y 2048 en WebP).
- Terminado cuando: se puede mirar alrededor a 60 FPS en PC y ≥ 30 FPS en gama baja, y la memoria no crece al viajar varias veces.

**PR-05 · Vuelo, plano y navegación** — `funcion/navegacion`
- Entrega: `volarA` (giro, acercamiento, fundido con desenfoque, asentamiento), botón "Volver", **plano en miniatura** dibujado con líneas con saltos directos, navegación por teclado, enrutado por nodo (cada lugar con su dirección web para compartir).
- Terminado cuando: ir y volver entre cualquier par de lugares es fluido y sin saltos.

**PR-06 · Motor de trazos** — `funcion/motor-trazos`
- Entrega: `dibujarTrazos`, secuencia dibujo → foto, bucle de vapor con líneas, `scripts/revisar-svg` (avisa si un SVG tiene rellenos, demasiados trazos o trazos rotos), guía `docs/dibujo-a-mano.md` para calcar fotos en Figma/Illustrator.
- Terminado cuando: un SVG de prueba se dibuja y se funde con su foto, y el revisor detecta un SVG fuera de reglas.

**PR-07 · Carga, modos y respaldo** — `funcion/carga-y-modos`
- Entrega: pantalla de carga con la taza de líneas y porcentaje real, detección de nivel de calidad (4 niveles) con selector manual, `prefers-reduced-motion`, **modo simple** con tres tarjetas y HTML real, ajuste de velo de color de los panoramas por modo Leche/Espresso.
- Terminado cuando: los 4 niveles y el modo simple se pueden probar desde el selector.

### Fase C · Escenas (PR-08 a PR-16)

**PR-08 · La puerta** — `escena/puerta`
- Entrega: capas (marco + hojas), dibujo de líneas → foto, palabra "Empuja.", apertura 3D con luz cálida, avance de cámara y paso al visor (5.5).
- Terminado cuando: la apertura dura 2–3 s sin saltos y existe versión de una hoja y de dos.

**PR-09 · La entrada** — `escena/entrada`
- Entrega: nodo N1 con los tres puntos de salida (Compartir, Conocer, La cafetería), el plano en miniatura, resplandor de luz y detalles tocables básicos (plantas, cuadros con una palabra).
- Terminado cuando: desde la puerta se llega a los tres caminos sin cortes.

**PR-10 · La cafetería (barra)** — `escena/barra`
- Entrega: nodo N2, marco del barista con dibujo y clip en bucle, cafetera, vapor con líneas, tazas interactivas, globos con **frases cotidianas** (rotación y al tocar), panel de dirección, horario y mapa dibujado.
- Terminado cuando: el clip y el vapor funcionan sin que baje de 30 FPS en gama baja.

**PR-11 · Conocer** — `escena/conocer`
- Entrega: nodo N4, **rueda de sabores** interactiva, **historia** (línea de tiempo), **tuestes** (4 granos), **del grano a la taza**, **origen y proceso** (3 tarjetas); todo dibujado con líneas, máx. 8 palabras por texto; rincón **"Los más compartidos"** oculto hasta tener datos reales.
- Terminado cuando: cada pieza se entiende sin párrafos y el rincón de "más compartidos" no aparece sin datos.

**PR-12 · Compartir (portada de la zona)** — `escena/compartir`
- Entrega: nodo N3 con los botones **"Tengo café"** y **"Busco café"**, la invitación a crear cuenta y la animación de un frasco que pasa de una mano a otra (dibujada).
- Terminado cuando: ambos botones llevan a la pantalla de acceso y regresan sin errores.

**PR-13 · Objetos con vida** — `funcion/objetos-interactivos`
- Entrega: lámpara con resplandor, pizarra del día con efecto de tiza y frases rotativas, campanilla, tintineo de tazas, brillos de acento y palabras en plantas y cuadros.
- Terminado cuando: cada objeto responde al toque en PC y teléfono y se puede desactivar con "Efectos: ninguno".

**PR-14 · Sonido** — `funcion/sonido`
- Entrega: botón de sonido, capas por lugar (5.9), preferencia guardada, volumen bajo.
- Terminado cuando: el sonido cambia al viajar y respeta el interruptor.

**PR-15 · Modo noche y panoramas alternos** — `funcion/modo-noche`
- Entrega: ajuste fino del modo Espresso (velo, viñeta, resplandores) y soporte para panoramas nocturnos reales cuando existan.
- Terminado cuando: el cambio de modo es suave y no recarga el panorama.

**PR-16 · Recorrido completo y lanzamiento v0.1** — `version/0.1`
- Entrega: todos los lugares unidos, pruebas Playwright (puerta, viaje, volver, modos, simple), auditoría Lighthouse y de memoria, accesibilidad (teclado, contraste, lectores de pantalla), metadatos y datos estructurados `CafeOrCoffeeShop`, fusión a `main`.
- Terminado cuando: Lighthouse móvil ≥ 85, LCP < 2,5 s y la lista 5.12 se cumple. **→ Hito v0.1 "Empuja la puerta".**

### Fase D · Extras visuales (PR-17)

**PR-17 · Grano y tazas en 3D** (opcional) — `funcion/modelos-3d`
- Entrega: un grano o taza 3D (< 1,5 MB, glTF con Draco/KTX2) en la sección Conocer, con alternativa de imagen para gama baja.
- Terminado cuando: se carga bajo demanda y no afecta la fluidez del visor.

### Fase E · Comunidad (PR-18 a PR-27)

**PR-18 · Cuentas y seguridad base** — `funcion/cuentas`
- Entrega: PostgreSQL + Prisma; Auth.js con Google y enlace por correo; roles; registro corto (alias, país, ciudad, mayoría de edad, términos); cabeceras de seguridad; límite de peticiones; 2FA opcional; descargar y borrar mis datos.
- Terminado cuando: se puede registrar, entrar, descargar y borrar la cuenta.

**PR-19 · Datos sensibles** — `funcion/datos-sensibles`
- Entrega: cifrado AES-256-GCM, libreta de direcciones cifrada, subida de fotos segura (Cloudinary), eliminación de EXIF, correo transaccional.
- Terminado cuando: una dirección guardada no se puede leer desde la base sin la clave.

**PR-20 · Publicar y ver lotes** — `funcion/lotes`
- Entrega: formulario simple de 3 pasos (foto, café, cantidad < 1 kg validada en el servidor), tipos de tostador, lista de lotes dentro de la zona Compartir, perfil público sencillo.
- Terminado cuando: un lote se publica y aparece, y uno de 1 kg o más se rechaza.

**PR-21 · Trueque sencillo** — `funcion/trueque`
- Entrega: pedido ofreciendo un lote, aceptación, chat privado en tiempo real, doble confirmación, revelado y ocultamiento (15 días) de la dirección, estados *enviado* y *recibido*, aviso de aduanas, límite de intercambios activos, notificaciones, cancelación con motivo.
- Terminado cuando: un intercambio completo funciona entre dos cuentas y la dirección nunca es visible fuera del acuerdo.

**PR-22 · Opinión y veredictos** — `funcion/opiniones`
- Entrega: los 5 veredictos con fotos de granos, hasta 3 notas, conteo por café (sin promedios), modo especializado opcional, y el rincón real de **"Los más compartidos"** en Conocer.
- Terminado cuando: tras *recibido* se habilita la opinión y el rincón aparece solo con ≥ 5 cafés.

**PR-23 · Regalos en eventos** — `funcion/regalos`
- Entrega: eventos (cumpleaños privado y opcional, Navidad, eventos locales), regalar con opinión opcional, tope anual y antigüedad mínima.
- Terminado cuando: un regalo se completa dentro de un evento y respeta los topes.

**PR-24 · Asistente de IA** — `funcion/asistente-ia`
- Entrega: trabajador en Docker con Ollama y cola de trabajos; propuesta de veredicto y notas (la persona confirma); normalizador de vocabulario; perfil privado con controles; descripción pública aprobada; reconocedor de cafés; recomendador; evaluaciones en español; degradación elegante si está apagado.
- Terminado cuando: precisión ≥ 80 % en las evaluaciones y la web funciona normal sin el trabajador.

**PR-25 · Marcas observadoras** — `funcion/marcas`
- Entrega: solicitud, verificación manual, panel de solo lectura, anonimización con mínimo de opiniones, pruebas de permisos.
- Terminado cuando: ningún dato identifica a un autor en el panel.

**PR-26 · Moderación y administración** — `funcion/moderacion-admin`
- Entrega: reportes, moderación asistida (ventas encubiertas, insultos, datos personales), cola, sanciones, bloqueos, panel para editar horarios, frases del día, eventos y límites, bitácora, términos y privacidad.
- Terminado cuando: un reporte llega a la cola y una sanción se aplica y queda registrada.

**PR-27 · Calidad final** — `funcion/calidad-final`
- Entrega: PWA instalable, accesibilidad WCAG AA, pruebas en dispositivos reales (incluida gama baja), respaldos de la base de datos con restauración probada, monitoreo de errores, auditoría OWASP Top 10, manual de la cafetería.
- Terminado cuando: sin errores críticos y con la restauración verificada.

### Fase F · Cierre y futuro (PR-28 y PR-29)

**PR-28 · Lanzamiento v1.0** — `version/1.0`
- Entrega: fusión a `main`, notas de versión, dominio.
- Terminado cuando: v1.0 publicada.

**PR-29 · Tostador (futuro)** — `escena/tostador`
- Entrega: nuevo nodo N5 con su panorama y enlace desde la entrada, activado con un interruptor de función.
- Terminado cuando: aparece un cuarto camino sin tocar el motor.

### Versiones

| Versión | Al terminar | Resultado |
|---|---|---|
| v0.0.x | PR-03 | Base técnica y diseño |
| **v0.1** | **PR-16** | **Entras a la cafetería y te mueves por ella** |
| v0.2 | PR-17 | Detalles en 3D |
| v0.5 | PR-23 | Trueque, opiniones y regalos |
| v0.8 | PR-26 | IA, marcas y moderación |
| v1.0 | PR-28 | Lanzamiento completo |
| v1.1 | PR-29 | Tostaduría |

---

## 11. Decisiones pendientes

1. **Acento de color:** ⭐ A (rosa cereza), B (ámbar) o C (menta).
2. **Fotos:** ¿cuándo me las pasas? Con ellas se decide el camino de panoramas (real, completado con IA o parcial de 180°).
3. **Puerta:** ¿de una hoja o de dos? ¿Con vidrio?
4. **Barista en el clip:** ¿manos y siluetas sin rostro, o con el equipo a cuadro (con su permiso)?
5. **Textos en Conocer:** ¿se mantiene el máximo de 8 palabras también al revelar detalles, o permites hasta 12 palabras en esa zona?
6. **Dónde correrá la IA:** PC de la cafetería o servidor económico.
7. **Límite por defecto de cantidad:** 250, 500 o 900 g.
8. **Nombre comercial** de la web (el repo seguirá como `grano-a-taza`).
9. **Sonido:** ¿lo grabas tú o empezamos con bibliotecas libres?
10. **Referencia pendiente:** Figma no pudo abrirse; dime qué efecto te gustó de ahí si quieres incluirlo.
