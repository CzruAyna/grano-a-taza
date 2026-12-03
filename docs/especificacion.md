# grano-a-taza

> **Repositorio:** `grano-a-taza` (nombre provisional del repo).
> **Qué es:** la web de una **cafetería de especialidad** que presenta qué hace y cómo lo hace, y que alberga una **comunidad de consumidores** que intercambian pequeñas cantidades de café en grano (trueque café por café y regalos en fechas especiales). Cada café se comenta y se califica por la **calidad del grano**. Un **asistente de IA propio y gratuito** analiza los comentarios, reconoce cada café y ayuda a cada persona.
> **Experiencia visual:** cinematográfica nivel **B**: 3D puntual (granos, taza) + fotografías reales por capas + puertas que se abren al bajar, escenas encadenadas y transiciones tipo película. **Multiplataforma** (PC, tablet, teléfono).
> **Idioma:** código, ramas, PR y documentación **en español**.

---

## Índice

1. Visión y reglas
2. Decisiones ya tomadas
3. Arquitectura
4. Tecnologías
5. Dirección cinematográfica (animación)
6. El sitio de la cafetería
7. Catálogo de cafés y reconocimiento
8. Trueque y regalos
9. Calificación por calidad del grano
10. Asistente de IA de la web
11. Marcas observadoras
12. Seguridad y privacidad
13. Creación del repositorio paso a paso
14. Licencia (abierto pero reservado)
15. README inicial
16. Ramas y formato de PR
17. Plan completo de PR (por fases)
18. Hitos
19. Decisiones pendientes

---

## 1. Visión y reglas

**Visión.** Que el café que alguien disfruta en casa (comprado, tostado por sí mismo o de su propia producción) viaje de mano en mano. La comunidad lo cata y, con el tiempo, el sistema sabe **qué café es cuál y qué tan bueno es su grano**. Todo ocurre dentro de una web que se siente como entrar a la cafetería: puertas que se abren, granos que giran y escenas que se encadenan.

**Reglas de la comunidad**

1. Solo **personas consumidoras** intercambian. Las empresas no venden, no publican y no contactan a nadie.
2. **Trueque café por café.** El regalo existe solo en fechas o eventos especiales (sección 8).
3. **Menos de 1 kg** por intercambio (máximo configurable, por defecto 500 g). Nada con escala industrial.
4. **Sin dinero** dentro de la plataforma.
5. **Cada quien maneja y paga su envío**, nacional o internacional, y cumple las normas aduaneras y fitosanitarias de su país. La web lo avisa, y los términos de uso dejan la responsabilidad en cada usuario.
6. La **dirección** solo se revela cuando ambas partes aceptan el acuerdo, y se oculta de nuevo después.
7. El **perfil detallado** de cada persona es **privado**: solo ella lo ve. Los demás ven una descripción sencilla.

---

## 2. Decisiones ya tomadas

| Tema | Decisión |
|---|---|
| Dueño de la web | Cafetería de especialidad (preparación de café); **tostaduría como módulo futuro** |
| Intercambio | Trueque café por café; **regalos** en cumpleaños, Navidad y eventos locales |
| Límite | Menos de 1 kg por intercambio |
| Tipos de café | Marca comercial, tostado casero, producción propia, grano verde tostado por el usuario |
| Calificación | Por **calidad del grano**, sin estrellas |
| IA | **Propia, local en la infraestructura de la web, gratuita** (modelo abierto) |
| Perfiles | El detallado es privado; el público es sencillo |
| Empresas | Solo **observan** los comentarios de su café, anonimizados |
| Nivel visual | **B**: 3D puntual + fotos por capas + transiciones cinematográficas |
| Inicio de sesión | Google + correo |
| Idioma | Español |
| Licencia | Propietaria, repositorio visible |

---

## 3. Arquitectura

```
┌────────────────────────────── NAVEGADOR ──────────────────────────────┐
│ Next.js (React) · GSAP + ScrollTrigger · Lenis · React Three Fiber     │
│ Motor de escenas cinematográficas · Niveles de calidad por dispositivo │
└───────────────────────────────▲────────────────────────────────────────┘
                                │ HTTPS
┌───────────────────────────────▼─────── SERVIDOR WEB (Next.js) ─────────┐
│ Auth.js (Google) · API · Validación Zod · Límite de peticiones         │
│ Prisma → PostgreSQL · Almacenamiento de imágenes · Correo              │
│ Cola de trabajos IA (tabla en Postgres)                                 │
└───────────────────────────────▲────────────────────────────────────────┘
                                │ La cola se consulta (sin exponer el trabajador)
┌───────────────────────────────▼─────── TRABAJADOR IA (Docker) ─────────┐
│ Ollama + modelo abierto pequeño · Embeddings · Analizador de comentarios│
│ Reconocedor de cafés · Generador de perfiles · Moderación               │
│ Corre en una PC de la cafetería o en un VPS económico                   │
└─────────────────────────────────────────────────────────────────────────┘
```

**¿Por qué un trabajador separado?** La IA es gratuita porque usa modelos abiertos, pero necesita una máquina que la ejecute. El trabajador **sale** a buscar los trabajos a la cola, así que no necesita una IP pública. Puede correr en la **PC de la cafetería** (el mismo PC taller del proyecto `asistente-administrativo`, si existe). Si está apagado, los análisis esperan y la web sigue funcionando.

---

## 4. Tecnologías

| Capa | Tecnología |
|---|---|
| Framework | **Next.js (App Router) + TypeScript** |
| Estilos | **Tailwind CSS** |
| Animación por scroll | **GSAP + ScrollTrigger** (escenas fijadas, líneas de tiempo) |
| Scroll suave | **Lenis** |
| 3D | **React Three Fiber + Drei** (glTF comprimido con Draco/KTX2) |
| Micro-interacciones | **Motion (Framer Motion)** |
| Transiciones entre páginas | **View Transitions API** + Motion |
| Shaders | GLSL (vapor, brillo del grano) |
| Autenticación | **Auth.js v5** (Google + correo con enlace mágico) |
| Base de datos | **PostgreSQL** (Neon o Supabase, plan gratuito) + **Prisma** |
| Imágenes | **Cloudinary** o Supabase Storage + `next/image` |
| Tiempo real (chat del acuerdo) | Supabase Realtime o Pusher (plan gratuito) |
| Correo | **Resend** |
| Validación | **Zod** |
| Mapa | **Leaflet + OpenStreetMap** |
| IA | **Ollama** (Qwen 3 1.7B/4B o Gemma 3 4B) + embeddings (EmbeddingGemma / bge-small) |
| Trabajador IA | **Node.js/TypeScript** en **Docker** |
| Pruebas | **Vitest** (unidad), **Playwright** (extremo a extremo) |
| Hosting web | **Vercel** (plan gratuito para empezar) |

---

## 5. Dirección cinematográfica (animación)

### 5.1 Principios de puesta en escena

- **La web es una película en escenas.** Cada sección es una "escena" con entrada, clímax y salida, controlada por el scroll.
- **Fotografía real, no dibujos.** Las capas son fotos recortadas (PNG/WebP con transparencia) de granos, tazas, puertas, cafetales, vapor y manos. Primero, fotos con licencia libre (Unsplash, Pexels); después, una **sesión fotográfica propia de la cafetería** (muy recomendado).
- **El 3D solo donde brilla:** el grano protagonista y la taza. Modelos glTF de licencia libre (Poly Haven, Sketchfab CC0) o encargados.
- **Las imágenes interactúan entre sí:** lo que pasa en una capa afecta a otra (el grano que cae salpica la taza, el vapor se aparta del cursor, las puertas al abrirse empujan la luz hacia la siguiente escena).

### 5.2 Guion de la portada (scroll de arriba a abajo)

| Escena | Qué pasa |
|---|---|
| **1. La fachada** | Foto de la puerta de la cafetería en capas (marco, puertas, interior). Al bajar, **las puertas se abren en perspectiva 3D**, la cámara "entra" y la luz cálida inunda la pantalla |
| **2. El grano protagonista** | Un grano 3D flota y gira con el cursor (o el giroscopio en el móvil). El título aparece letra por letra |
| **3. El viaje del grano** | Scroll **horizontal fijado**: cereza → grano verde → tostado → molido → taza. El grano 3D cambia de color según el tueste mientras las fotos de fondo se deslizan en parallax |
| **4. Cómo lo hacemos** | Telón que se corre: aparecen métodos (V60, espresso, Chemex) como tarjetas fotográficas que se barajan y se inclinan hacia el cursor |
| **5. La comunidad** | Puntos de luz sobre un mapa: cafés viajando entre personas, con arcos animados |
| **6. Taza servida** | Taza 3D con vapor (shader) que reacciona al cursor; llamada a la acción: "Comparte tu café" |
| **7. Créditos** | Pie de página como créditos de película |

### 5.3 Otras páginas

- **Transiciones:** cortina de café que se vierte o fundido a negro entre páginas.
- **Ficha de un café:** el grano gira mientras al costado se arma el "perfil de la comunidad" con animación.
- **Intercambio aceptado:** animación de dos tazas que brindan.
- **Catar:** la rueda de sabores gira y se expande al tocarla.

### 5.4 Niveles de calidad (para que funcione en cualquier dispositivo)

| Nivel | Dispositivo | Qué se muestra |
|---|---|---|
| **Alto** | PC y tablets potentes | Todo: 3D, shaders, parallax de 5+ capas |
| **Medio** | Teléfonos medios | 3D sin sombras, parallax de 3 capas |
| **Bajo** | Gama baja o ahorro de batería | Fotos animadas sin 3D (secuencias de imágenes) |
| **Reducido** | `prefers-reduced-motion` | Versión estática y elegante con fundidos suaves |

Se detecta por GPU, memoria y FPS medidos en los primeros segundos. Reglas:
- Solo se anima `transform` y `opacity`.
- Los modelos 3D pesan menos de 1,5 MB cada uno.
- Lighthouse móvil ≥ 85.
- Diseño *mobile-first*: teléfono < 640 px, tablet 640–1024 px, PC > 1024 px.
- En pantallas táctiles, los efectos de cursor se reemplazan por **giroscopio** o **arrastre**.

### 5.5 Paleta y tipografía

- Colores: crema `#F3E9DC`, tostado `#4B2E2B`, caramelo `#C08552`, verde grano `#7A8450`, espresso `#1E1412`.
- Tipografías: **Fraunces** (títulos) e **Inter** (texto).
- Temas: claro "leche" y oscuro "espresso".

---

## 6. El sitio de la cafetería

| Sección | Contenido |
|---|---|
| Inicio | La película de la portada (sección 5.2) |
| Quiénes somos | Historia, filosofía, equipo (fotos reales) |
| Cómo lo hacemos | Métodos, origen de los cafés que usan, proceso |
| Carta | Bebidas y comida (informativa, **sin venta en línea**) |
| Visítanos | Ubicación (mapa), horario, contacto |
| Comunidad | Acceso al intercambio, catas y blog |
| **Tostaduría** | **Módulo futuro**, oculto con un interruptor de función |

El contenido se edita desde un **panel de administración** sencillo (textos, fotos y horarios), sin tocar código.

---

## 7. Catálogo de cafés y reconocimiento

Un café se describe en **dos partes**, porque el mismo grano verde puede dar cafés muy distintos según quién lo tueste:

**A) Origen del grano**
- País, región, finca o productor
- Variedad
- Proceso (lavado, natural, honey, anaeróbico…)
- Altitud
- Cosecha

**B) Tueste**
- Quién tuesta:
  - **Marca comercial**
  - **Tostado casero** (el propio usuario)
  - **Producción propia** (cultiva y tuesta)
  - **Grano verde comprado y tostado por el usuario**
- Técnica (sartén, tostador casero, máquina, horno…)
- Nivel de tueste y perfil
- Fecha de tueste

**Lote compartido** = Origen + Tueste + cantidad + fotos. Es lo que se publica para intercambiar.

**Reconocimiento automático** (lo hace el asistente)
- Al publicar, sugiere: "¿Es el mismo café que *Caranavi Lavado – tostado por Ana*?" (comparación por embeddings + campos).
- Agrupa comentarios del mismo origen con distintos tuestes, para mostrar **cómo cambia el café según la técnica**.
- Detecta inconsistencias (por ejemplo, un proceso que no encaja con la región) y pide confirmación.
- Construye para cada café un **perfil comunitario**: notas más mencionadas, veredicto de calidad predominante y comparación entre tuestes.

---

## 8. Trueque y regalos

### 8.1 Trueque (flujo principal)

```
1. Ana publica un Lote: 250 g de Caranavi lavado, tueste casero
2. Luis solicita y ofrece a cambio su Lote (cantidad similar; el sistema sugiere el equilibrio)
3. Ana acepta → se abre el espacio privado del acuerdo (chat + formulario)
4. Ambos confirman → se revelan las direcciones (descifradas solo para ellos)
5. Cada uno envía por su cuenta → marca "Enviado" (opcional: número de guía)
6. Cada uno marca "Recibido"
7. Se habilita la cata de ese café
8. Ambos dejan constancia del cumplimiento ("llegó bien empacado", "a tiempo")
9. A los 15 días la dirección se oculta automáticamente
```

### 8.2 Regalos (condicionados)

- Solo dentro de **eventos**: cumpleaños (el que cumple puede recibir), Navidad y **eventos locales** que publica la cafetería o la comunidad ("intercambio local de diciembre en La Paz").
- Quien regala puede **exigir una opinión obligatoria**. Si el receptor no la deja en el plazo indicado, no puede recibir otro regalo hasta cumplir.
- Límites: máximo de regalos recibidos por persona al año; se exige antigüedad mínima de la cuenta o un intercambio previo cumplido.
- **Encuentros locales:** se puede entregar en persona (por ejemplo, en la cafetería) sin compartir direcciones.

---

## 9. Calificación por calidad del grano

Sin estrellas. El veredicto se inspira en la **selección del grano**:

| Veredicto | Significado |
|---|---|
| 🍒 **Cereza Madura** | Excepcional, grano impecable, lo buscaría siempre |
| 🫘 **Grano Noble** | Muy buena calidad, notas claras |
| 🟤 **Grano Honesto** | Correcto, cumple, sin sorpresas |
| 🍂 **Grano Cansado** | Pasado de frescura o apagado |
| ⚠️ **Grano con Defectos** | Defectos visibles o en taza (quebrados, quemados, sabores extraños) |

### 9.1 Modo sencillo
- Veredicto (fotos de granos reales como botones).
- Hasta 3 notas de sabor de la rueda.
- Comentario libre.

### 9.2 Modo especializado (para catadores)

**Calidad física del grano**
- Uniformidad del tueste
- Defectos visibles
- Frescura (días desde el tueste)
- Aroma en seco

**En taza**
- Aroma en húmedo
- Acidez (apagada ↔ vibrante)
- Cuerpo (sedoso ↔ denso)
- Dulzor
- Retrogusto
- Balance
- Notas de sabor

**Preparación**
- Método, molienda, dosis, ratio, temperatura

Se visualiza como un **radar en forma de taza vista desde arriba**.

### 9.3 Lo que añade el asistente
- **Lee el comentario** y propone el veredicto y las notas ("Por lo que escribiste, suena a *Grano Noble* con notas a chocolate; ¿confirmas?"). La persona siempre decide.
- **Normaliza el lenguaje** de cada persona. Si alguien siempre dice "suave" para referirse a poco cuerpo, el sistema lo aprende y traduce su vocabulario al común. Así los comentarios de todos se vuelven comparables.
- En cada café se muestra **cuántas personas** dieron cada veredicto ("14 Cereza Madura · 6 Grano Noble · 1 Grano Cansado"), nunca un promedio numérico.

---

## 10. Asistente de IA de la web

**Gratuito y propio:** un modelo abierto pequeño que corre en el **trabajador IA** (Docker con Ollama). No usa APIs de pago.

| Función | Descripción |
|---|---|
| Analizador de comentarios | Extrae veredicto, notas y atributos de un texto libre |
| Perfil privado del catador | Aprende cómo cata la persona y cómo se expresa (vocabulario, preferencias, métodos). **Solo lo ve esa persona** |
| Descripción pública sencilla | Una línea generada y **aprobada por el usuario**: "Catador curioso, prefiere filtrados y notas frutales" |
| Reconocedor de cafés | Sugiere coincidencias y agrupa lotes (sección 7) |
| Ayudante del formulario | Guía la cata con preguntas ("¿notaste acidez cítrica o más bien de manzana?") |
| Recomendador | Sugiere cafés de la comunidad según el paladar de la persona |
| Resumen por café | Redacta el perfil comunitario de cada café |
| Moderación | Detecta ventas encubiertas, cuentas comerciales, insultos y datos personales en el texto |
| Resumen para marcas | Informe anónimo agregado para las marcas observadoras |

**Privacidad de la IA**
- Los análisis se guardan vinculados al usuario y **no se exponen** en APIs públicas.
- La persona puede **ver, corregir o borrar** su perfil.
- Se puede desactivar el análisis personal en los ajustes.

---

## 11. Marcas observadoras

- Una marca puede pedir una **cuenta de observadora** con verificación manual de la cafetería.
- Ve únicamente el **perfil comunitario agregado** de los cafés con su marca:
  - veredictos;
  - notas;
  - comentarios **sin nombre, alias ni ubicación** del autor;
  - el resumen de la IA.
- **No puede:** publicar, intercambiar, enviar mensajes, responder comentarios ni ver perfiles de personas.
- Los comentarios se muestran a las marcas solo cuando hay un mínimo de opiniones (por ejemplo, 5), para evitar que se identifique a alguien.

---

## 12. Seguridad y privacidad

- **Auth.js** con Google OAuth y enlace mágico por correo (sin contraseñas que filtrar). 2FA opcional.
- **Direcciones cifradas** con AES-256-GCM. La clave está fuera de la base de datos, en variables de entorno o un gestor de secretos. Solo se descifran para la contraparte de un acuerdo activo.
- **Cookies seguras**, protección CSRF, cabeceras CSP y HSTS, HTTPS obligatorio.
- **Validación Zod** en todo dato que entra; Prisma evita la inyección SQL; el HTML de los comentarios se sanitiza.
- **Límite de peticiones** en registro, inicio de sesión, solicitudes y mensajes.
- **EXIF eliminado** de todas las fotos (puede revelar ubicación).
- **Roles:** usuario, marca observadora, moderador, administrador (cafetería).
- **Derechos del usuario:** descargar todos sus datos y borrar su cuenta (borrado real, con anonimización de sus comentarios en los perfiles comunitarios).
- **Registro de auditoría** de las acciones administrativas.
- Revisión de la checklist **OWASP Top 10** antes de lanzar.
- Política de privacidad y términos de uso: envíos, aduanas y responsabilidad de cada usuario.

---

## 13. Creación del repositorio paso a paso

1. Instala **Git**, **Node.js 22 LTS**, **pnpm**, **VS Code** y **Docker Desktop**. Crea tu cuenta de **GitHub**.
2. En GitHub: **New repository** → `grano-a-taza` → **Public** (ver sección 14). **No** marques README, .gitignore ni licencia.
3. Clona el repositorio:
   ```bash
   git clone https://github.com/TU_USUARIO/grano-a-taza.git
   cd grano-a-taza
   ```
4. Ejecuta el **PR-001** (README, LICENCIA, .gitignore, .editorconfig) directamente en `main`.
5. Crea la rama de integración:
   ```bash
   git checkout -b desarrollo && git push -u origin desarrollo
   ```
6. Protege `main` y `desarrollo`: exigir PR y CI verde.
7. Prepara los servicios externos (gratuitos) cuando lo pida cada PR:
   - **Google Cloud Console** → credenciales OAuth (PR-052)
   - **Neon/Supabase** → base de datos (PR-048)
   - **Cloudinary** → imágenes (PR-061)
   - **Resend** → correo (PR-063)
   - **Vercel** → despliegue (PR-011)
8. Los secretos van **solo** en `.env.local` y en las variables de Vercel. Nunca en el repositorio.

**`.gitignore` esencial**

```
node_modules/
.next/
.env*
!.env.ejemplo
*.log
/coverage
/trabajador-ia/modelos/
```

---

## 14. Licencia (abierto pero reservado)

Repositorio **público** con licencia **propietaria**: se puede ver, pero no usar, copiar ni distribuir sin permiso. Como la web maneja datos de usuarios, **nunca** se suben secretos ni datos reales. Si prefieres esconder el diseño hasta el lanzamiento, mantenlo privado y ábrelo después.

**Archivo `LICENCIA`** (texto base; conviene revisión legal para uso comercial):

```
Copyright (c) 2026 [NOMBRE DE LA CAFETERÍA O TITULAR]. Todos los derechos reservados.

Este repositorio y todo su contenido (código fuente, documentación, diseños,
animaciones, modelos 3D, fotografías propias, textos y demás materiales) son
propiedad exclusiva del titular.

Se permite únicamente visualizar el contenido a través de la plataforma GitHub.
Queda prohibido, sin autorización previa y por escrito del titular: usar, copiar,
modificar, publicar, distribuir, sublicenciar, vender o crear obras derivadas,
total o parcialmente.

Los recursos de terceros (fotografías, modelos 3D, tipografías, librerías) conservan
sus propias licencias, detalladas en CREDITOS.md.

EL CONTENIDO SE PROPORCIONA "TAL CUAL", SIN GARANTÍAS DE NINGÚN TIPO.

Contacto: [correo]
```

---

## 15. README inicial

```markdown
# Grano a Taza

Web de una cafetería de especialidad y su comunidad de intercambio de café entre
consumidores. Trueque café por café, catas por calidad del grano, y un asistente de IA
propio que reconoce cada café y entiende a cada catador.

## Estado
🚧 En desarrollo — ver `docs/plan.md`.

## Características (objetivo)
- Experiencia cinematográfica: puertas que se abren, 3D, escenas por scroll
- Trueque de café (< 1 kg) y regalos en fechas especiales
- Calificación por calidad del grano (sin estrellas)
- IA gratuita y propia para analizar comentarios
- Privacidad: direcciones cifradas, perfiles privados
- PC, tablet y teléfono

## Estructura
- `src/app/` páginas
- `src/escenas/` escenas cinematográficas
- `src/componentes/` interfaz
- `src/lib/` autenticación, base de datos, cifrado, validaciones
- `prisma/` modelo de datos
- `trabajador-ia/` asistente de IA (Docker)
- `public/medios/` fotos y modelos 3D optimizados
- `docs/` documentación

## Licencia
Propietaria — todos los derechos reservados. Ver `LICENCIA` y `CREDITOS.md`.
```

---

## 16. Ramas y formato de PR

| Rama | Uso |
|---|---|
| `main` | Producción (despliegue automático en Vercel) |
| `desarrollo` | Integración; versión de vista previa |
| `funcion/<nombre>` | Un PR del plan |
| `escena/<nombre>` | Escenas cinematográficas (para iterar visualmente por separado) |
| `arreglo/<nombre>` | Correcciones |
| `experimento/<nombre>` | Pruebas descartables |
| `version/<x.y>` | Lanzamientos |

Commits en español: `func:`, `arreglo:`, `escena:`, `docs:`, `prueba:`, `refactor:`, `estilo:`.

**Formato de cada PR**

```
Título: PR-XXX · <objetivo>
Rama: funcion/<nombre> → desarrollo
Objetivo / Archivos / Tareas [ ] / Terminado cuando / Depende de
Capturas o video (obligatorio en PR visuales: PC, tablet y teléfono)
```

**Prompt base para una IA de programación**

```
Eres el desarrollador del proyecto "grano-a-taza". Usa grano-a-taza.md como
especificación. Todo el código, nombres de archivos, variables, funciones, comentarios
y documentación deben estar en español. Implementa el PR-[NÚMERO] "[OBJETIVO]" en la
rama [RAMA]. Respeta Next.js App Router + TypeScript + Tailwind; para animación GSAP
ScrollTrigger + Lenis + React Three Fiber, con niveles de calidad y
prefers-reduced-motion. Incluye pruebas. No toques archivos fuera del alcance.
Entrega: archivos creados/modificados, cómo probarlo y la descripción del PR con checklist.
```

---

## 17. Plan completo de PR (por fases)

### Fase 0 · Fundación (PR-001 a PR-014)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 001 | `main` (directo) | README, LICENCIA, .gitignore, .editorconfig | Los archivos están en `main` |
| 002 | `funcion/documentacion-base` | `docs/`: visión, arquitectura, glosario, este plan | Docs publicados |
| 003 | `funcion/plantillas-github` | Plantillas de PR e issues, CODEOWNERS | Plantilla visible |
| 004 | `funcion/guia-contribucion` | CONTRIBUIR.md con convenciones en español | Guía lista |
| 005 | `funcion/proyecto-next` | `create-next-app` con TypeScript, Tailwind y App Router; carpetas en español | `pnpm dev` funciona |
| 006 | `funcion/calidad-codigo` | ESLint, Prettier, Husky, lint-staged | Commits verificados |
| 007 | `funcion/pruebas-base` | Vitest + Playwright configurados | Una prueba de ejemplo pasa |
| 008 | `funcion/ci` | GitHub Actions: lint, tipos, pruebas, compilación | CI verde |
| 009 | `funcion/seguridad-repo` | SECURITY.md, Dependabot, escaneo de secretos | Alertas activas |
| 010 | `funcion/variables-entorno` | `.env.ejemplo` + validación con Zod al arrancar | Falla claro si falta una variable |
| 011 | `funcion/despliegue-vercel` | Conectar Vercel: `main` a producción, PR a vista previa | URL de vista previa por PR |
| 012 | `funcion/creditos` | CREDITOS.md para registrar las licencias de fotos y modelos | Plantilla lista |
| 013 | `funcion/docker-desarrollo` | docker-compose con Postgres local | Base local funcionando |
| 014 | `funcion/versionado` | CHANGELOG y versión semántica | `v0.0.1` |

### Fase 1 · Sistema visual y motor cinematográfico (PR-015 a PR-040)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 015 | `funcion/tokens-diseno` | Colores, tipografías (Fraunces, Inter), espacios, temas leche/espresso | Tema aplicado |
| 016 | `funcion/rejilla-responsiva` | Rejilla y puntos de corte mobile-first | Se ve bien en 3 tamaños |
| 017 | `funcion/componentes-base` | Botón, tarjeta, campo, modal, etiqueta, avatar | Catálogo de componentes |
| 018 | `funcion/pagina-componentes` | Página interna para ver todos los componentes | Revisión visual fácil |
| 019 | `funcion/scroll-lenis` | Integrar Lenis con GSAP ScrollTrigger | Scroll suave sincronizado |
| 020 | `funcion/motor-escenas` | Abstracción `Escena` (entrada, clímax, salida, fijado) | Escenas reutilizables |
| 021 | `funcion/niveles-calidad` | Detección de GPU, memoria y FPS → alto/medio/bajo/reducido | Nivel correcto por dispositivo |
| 022 | `funcion/movimiento-reducido` | Soporte para `prefers-reduced-motion` | Versión estática elegante |
| 023 | `funcion/sensores-tactiles` | Giroscopio y arrastre como sustituto del cursor | Interacción en el móvil |
| 024 | `funcion/canal-medios` | Flujo de optimización: WebP/AVIF, PNG recortados, tamaños | Script de medios |
| 025 | `funcion/canal-3d` | gltf-transform: Draco, KTX2, peso < 1,5 MB | Modelos optimizados |
| 026 | `funcion/lienzo-3d` | Lienzo R3F compartido y diferido (solo carga si se ve) | 3D sin bloquear la carga |
| 027 | `funcion/cargador-cinematico` | Pantalla de carga con un grano girando + progreso real | Carga elegante |
| 028 | `escena/puertas` | Escena 1: puertas en perspectiva que se abren con el scroll | Efecto "entrar" logrado |
| 029 | `escena/grano-protagonista` | Escena 2: grano 3D que sigue al cursor o giroscopio | Grano interactivo |
| 030 | `escena/viaje-grano` | Escena 3: scroll horizontal fijado de cereza a taza | Secuencia completa |
| 031 | `funcion/material-tueste` | Shader que cambia el color del grano según el tueste | Transición de color fluida |
| 032 | `escena/como-lo-hacemos` | Escena 4: telón + tarjetas de métodos que se barajan | Interacción de tarjetas |
| 033 | `funcion/tarjetas-magneticas` | Inclinación hacia el cursor y empuje entre vecinas | Efecto en tarjetas |
| 034 | `escena/mapa-comunidad` | Escena 5: mapa con arcos animados | Arcos animados |
| 035 | `escena/taza-vapor` | Escena 6: taza 3D + shader de vapor reactivo | El vapor responde al cursor |
| 036 | `escena/creditos` | Escena 7: pie de página como créditos | Pie animado |
| 037 | `funcion/transiciones-pagina` | View Transitions + cortina de café entre páginas | Transiciones fluidas |
| 038 | `funcion/texto-animado` | Revelado de títulos letra a letra y por línea | Componente reutilizable |
| 039 | `funcion/sonido-ambiente` | Sonido opcional (molino, vertido), apagado por defecto | Interruptor de sonido |
| 040 | `funcion/rendimiento-escenas` | Medir FPS, ajustar y auditar con Lighthouse ≥ 85 en móvil | Meta alcanzada |

### Fase 2 · Sitio de la cafetería (PR-041 a PR-047)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 041 | `funcion/portada` | Ensamblar las escenas 1–7 en la portada | Portada completa |
| 042 | `funcion/quienes-somos` | Historia, filosofía y equipo con parallax fotográfico | Página lista |
| 043 | `funcion/como-lo-hacemos` | Métodos y orígenes usados | Página lista |
| 044 | `funcion/carta` | Carta informativa con fotos | Carta visible |
| 045 | `funcion/visitanos` | Mapa, horario, contacto | Página lista |
| 046 | `funcion/interruptores-funcion` | Banderas de función (tostaduría oculta) | Activar y desactivar secciones |
| 047 | `funcion/seo-base` | Metadatos, Open Graph, sitemap, datos estructurados de la cafetería | SEO validado |

> **→ Hito v0.1 "Sitio de la cafetería"**: web pública cinematográfica en línea.

### Fase 3 · Cuentas y seguridad (PR-048 a PR-066)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 048 | `funcion/base-datos` | Prisma + PostgreSQL (Neon/Supabase) | Migración inicial |
| 049 | `funcion/esquema-usuarios` | Usuario, Cuenta, Sesión, Rol | Tablas creadas |
| 050 | `funcion/auth-base` | Configurar Auth.js | Sesión funcionando |
| 051 | `funcion/auth-correo` | Enlace mágico por correo | Inicio de sesión por correo |
| 052 | `funcion/auth-google` | Inicio de sesión con Google (OAuth) | Botón de Google funcional |
| 053 | `funcion/roles` | Usuario, marca observadora, moderador, administrador | Rutas protegidas |
| 054 | `funcion/registro-guiado` | Bienvenida: alias, país, ciudad, métodos, aceptación de términos | Perfil inicial creado |
| 055 | `funcion/verificacion-edad` | Declarar mayoría de edad en el registro | Requisito aplicado |
| 056 | `funcion/2fa` | 2FA opcional (TOTP) | 2FA funcional |
| 057 | `funcion/limite-peticiones` | Límite de peticiones en autenticación y API | Abuso bloqueado |
| 058 | `funcion/cabeceras-seguridad` | CSP, HSTS, X-Frame-Options, Referrer-Policy | Puntuación A en securityheaders |
| 059 | `funcion/cifrado-campos` | Utilidad AES-256-GCM para campos sensibles | Pruebas de cifrado |
| 060 | `funcion/direcciones` | Libreta de direcciones cifrada del usuario | Direcciones guardadas cifradas |
| 061 | `funcion/subida-imagenes` | Cloudinary con firma, validación de tipo y peso | Subida segura |
| 062 | `funcion/limpieza-exif` | Quitar metadatos de las fotos | Sin EXIF |
| 063 | `funcion/correo-transaccional` | Resend + plantillas de correo | Correos enviados |
| 064 | `funcion/exportar-datos` | Descargar todos mis datos (JSON) | Exportación completa |
| 065 | `funcion/borrar-cuenta` | Borrado real + anonimización | Cuenta eliminada |
| 066 | `funcion/auditoria-admin` | Bitácora de las acciones administrativas | Auditable |

### Fase 4 · Catálogo de cafés (PR-067 a PR-080)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 067 | `funcion/esquema-cafe` | Origen, Tueste, Lote, Marca | Tablas creadas |
| 068 | `funcion/catalogos-referencia` | Países, regiones, variedades, procesos, métodos, notas de sabor | Datos semilla cargados |
| 069 | `funcion/tipos-tostador` | Marca, casero, producción propia, verde tostado por el usuario | Selección por tipo |
| 070 | `funcion/formulario-origen` | Formulario de origen con autocompletado | Origen creado |
| 071 | `funcion/formulario-tueste` | Formulario de tueste (técnica, nivel, fecha) | Tueste creado |
| 072 | `funcion/publicar-lote` | Publicar un lote con fotos y cantidad (< 1 kg) | Lote visible |
| 073 | `funcion/validacion-cantidad` | Límite configurable; bloquea cantidades grandes | Validación en servidor |
| 074 | `funcion/ficha-cafe` | Página de un café con el grano 3D y su perfil | Ficha completa |
| 075 | `funcion/explorar` | Lista con filtros (origen, proceso, tueste, notas, tipo de tostador) | Filtros funcionando |
| 076 | `funcion/busqueda` | Búsqueda de texto | Resultados relevantes |
| 077 | `funcion/mapa-origenes` | Mapa de orígenes con Leaflet | Mapa interactivo |
| 078 | `funcion/galeria-lote` | Galería de fotos con zoom y deslizamiento | Galería táctil |
| 079 | `funcion/frescura` | Indicador de días desde el tueste | Indicador visible |
| 080 | `funcion/perfil-publico` | Perfil público sencillo del usuario | Perfil visible |

### Fase 5 · Trueque (PR-081 a PR-098)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 081 | `funcion/esquema-intercambio` | Intercambio, Oferta, Estado, Mensaje | Tablas creadas |
| 082 | `funcion/maquina-estados` | solicitado → aceptado → acordado → enviado → recibido → cerrado / cancelado | Transiciones válidas probadas |
| 083 | `funcion/solicitar-trueque` | Solicitar ofreciendo un lote propio | Solicitud enviada |
| 084 | `funcion/equilibrio-cantidades` | Sugerir cantidades equivalentes | Sugerencia mostrada |
| 085 | `funcion/bandeja-solicitudes` | Recibidas y enviadas; aceptar o rechazar | Bandeja funcional |
| 086 | `funcion/espacio-acuerdo` | Página privada del acuerdo | Solo ambas partes acceden |
| 087 | `funcion/chat-acuerdo` | Chat en tiempo real | Mensajes instantáneos |
| 088 | `funcion/formulario-acuerdo` | Fecha estimada, transportista, notas | Acuerdo confirmado por ambos |
| 089 | `funcion/revelar-direccion` | Descifrar solo tras la doble confirmación | Dirección visible solo a la contraparte |
| 090 | `funcion/ocultar-direccion` | Ocultamiento automático a los 15 días | Tarea programada |
| 091 | `funcion/marcar-enviado` | Enviado + número de guía opcional | Estado actualizado |
| 092 | `funcion/marcar-recibido` | Recibido + habilitar la cata | Cata disponible |
| 093 | `funcion/cumplimiento` | Constancias de cumplimiento (sin estrellas) | Reputación sumada |
| 094 | `funcion/limites-activos` | Máximo de intercambios activos por persona | Límite aplicado |
| 095 | `funcion/aviso-aduanas` | Aviso según los países de origen y destino | Aviso visible |
| 096 | `funcion/encuentro-local` | Entrega en persona sin compartir dirección | Opción disponible |
| 097 | `funcion/cancelacion` | Cancelar con motivo y efectos en la reputación | Cancelación limpia |
| 098 | `funcion/notificaciones` | Avisos en la web y por correo en cada cambio de estado | Notificaciones activas |

> **→ Hito v0.2 "Trueque funcional"**: cuentas, catálogo e intercambio completo.

### Fase 6 · Regalos y eventos (PR-099 a PR-106)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 099 | `funcion/esquema-eventos` | Evento (cumpleaños, Navidad, local), Regalo | Tablas creadas |
| 100 | `funcion/eventos-locales` | La cafetería o la comunidad publican eventos locales | Evento visible |
| 101 | `funcion/cumpleanos` | Fecha de cumpleaños opcional y privada | Habilita recibir regalos ese día |
| 102 | `funcion/ofrecer-regalo` | Publicar un regalo dentro de un evento | Regalo publicado |
| 103 | `funcion/opinion-obligatoria` | Condición de opinión obligatoria con plazo | Bloqueo hasta cumplir |
| 104 | `funcion/limites-regalos` | Tope anual + antigüedad mínima o intercambio previo | Reglas aplicadas |
| 105 | `funcion/animacion-regalo` | Animación especial al recibir un regalo | Animación lista |
| 106 | `funcion/calendario-eventos` | Calendario visual de eventos | Calendario navegable |

### Fase 7 · Catas y calificación (PR-107 a PR-118)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 107 | `funcion/esquema-cata` | Cata, Veredicto, Nota, Atributo | Tablas creadas |
| 108 | `funcion/selector-veredicto` | Cinco veredictos con fotos reales de granos | Selector animado |
| 109 | `funcion/rueda-sabores` | Rueda interactiva (giro y expansión) | Selección táctil |
| 110 | `funcion/cata-sencilla` | Formulario simple | Cata guardada |
| 111 | `funcion/cata-especializada` | Atributos del grano, la taza y la preparación | Cata experta guardada |
| 112 | `funcion/radar-taza` | Radar en forma de taza vista desde arriba | Gráfico animado |
| 113 | `funcion/cambio-modo` | Cambiar entre el modo sencillo y el especializado | Sin perder lo escrito |
| 114 | `funcion/consenso-cafe` | Conteo de veredictos + nube de notas | Visible en la ficha |
| 115 | `funcion/comparar-tuestes` | Mismo origen con tuestes distintos, lado a lado | Comparación visible |
| 116 | `funcion/comentarios` | Hilo de comentarios por café (sanitizado) | Comentarios publicados |
| 117 | `funcion/editar-cata` | Editar la cata propia, con historial | Historial guardado |
| 118 | `funcion/mis-catas` | Diario personal de catas | Lista personal |

### Fase 8 · Asistente de IA (PR-119 a PR-136)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 119 | `funcion/trabajador-docker` | `trabajador-ia/` con Node + Ollama en docker-compose | Contenedor arranca |
| 120 | `funcion/cola-trabajos` | Tabla de trabajos en Postgres + consulta segura | El trabajador procesa la cola |
| 121 | `funcion/autenticacion-trabajador` | Token del trabajador, con permisos mínimos | Acceso restringido |
| 122 | `funcion/modelo-ia` | Descarga y configuración del modelo (Qwen 3 / Gemma 3 pequeño) | Respuestas en español |
| 123 | `funcion/embeddings-cafes` | Vectores de lotes y comentarios (pgvector) | Similitud calculada |
| 124 | `funcion/analizador-comentarios` | Texto → veredicto, notas y atributos (JSON) | Precisión ≥ 80 % en evals |
| 125 | `funcion/sugerencia-veredicto` | Mostrar la propuesta en el formulario | El usuario confirma o cambia |
| 126 | `funcion/ayudante-cata` | Preguntas guía durante la cata | Ayudante en el formulario |
| 127 | `funcion/reconocedor-cafes` | Sugerir coincidencias al publicar | Sugerencias correctas |
| 128 | `funcion/agrupador` | Fusionar duplicados con confirmación | Catálogo limpio |
| 129 | `funcion/perfil-privado` | Perfil del catador (vocabulario, gustos, métodos) | Solo lo ve su dueño |
| 130 | `funcion/normalizador-lenguaje` | Traducir el vocabulario personal al común | Comparabilidad mejorada |
| 131 | `funcion/descripcion-publica` | Una línea pública aprobada por el usuario | Requiere aprobación |
| 132 | `funcion/resumen-cafe` | Perfil comunitario redactado | Resumen en la ficha |
| 133 | `funcion/recomendador` | Cafés sugeridos según el paladar | Recomendaciones útiles |
| 134 | `funcion/evals-ia` | Conjunto de pruebas de la IA en español | Puntuación medida |
| 135 | `funcion/controles-privacidad-ia` | Ver, corregir, borrar o desactivar el análisis personal | Controles funcionando |
| 136 | `funcion/funcionamiento-sin-ia` | La web funciona normal si el trabajador está apagado | Degradación elegante |

> **→ Hito v0.3 "Comunidad inteligente"**.

### Fase 9 · Marcas observadoras (PR-137 a PR-142)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 137 | `funcion/solicitud-marca` | Formulario de solicitud de cuenta de marca | Solicitud registrada |
| 138 | `funcion/verificacion-marca` | Verificación manual por el administrador | Marca verificada |
| 139 | `funcion/panel-marca` | Panel de solo lectura de sus cafés | Panel visible |
| 140 | `funcion/anonimizacion` | Quitar autor, alias y ubicación; mínimo de 5 opiniones | Sin datos identificables |
| 141 | `funcion/informe-marca` | Informe de la IA agregado | Informe descargable |
| 142 | `funcion/bloqueos-marca` | Sin publicar, mensajes ni intercambio (pruebas de permisos) | Permisos verificados |

### Fase 10 · Comunidad y blog (PR-143 a PR-150)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 143 | `funcion/blog` | Artículos de la cafetería (editor MDX o enriquecido) | Artículos publicados |
| 144 | `funcion/publicaciones-comunidad` | Publicaciones de usuarios (recetas, técnicas de tueste casero) | Publicaciones visibles |
| 145 | `funcion/reacciones-cafe` | Reacciones con temática de café (no "me gusta" genérico) | Reacciones activas |
| 146 | `funcion/seguir` | Seguir catadores y cafés | Feed personalizado |
| 147 | `funcion/feed` | Inicio de la comunidad con actividad | Feed animado |
| 148 | `funcion/insignias` | Insignias por cumplimiento y experiencia (sin ranking agresivo) | Insignias visibles |
| 149 | `funcion/guias-tueste` | Sección de guías de tostado casero | Guías publicadas |
| 150 | `funcion/compartir` | Compartir una ficha en redes (imagen generada) | Imagen de vista previa |

### Fase 11 · Moderación y administración (PR-151 a PR-158)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 151 | `funcion/reportes` | Reportar lotes, comentarios y usuarios | Reporte registrado |
| 152 | `funcion/moderacion-ia` | La IA detecta ventas encubiertas, insultos y datos personales | Marcado automático |
| 153 | `funcion/panel-moderacion` | Cola de moderación | Moderador actúa |
| 154 | `funcion/sanciones` | Avisos, suspensión y bloqueo | Sanciones aplicadas |
| 155 | `funcion/bloquear-usuario` | Un usuario bloquea a otro | Sin contacto entre ellos |
| 156 | `funcion/panel-admin` | Editar textos, fotos, horarios, límites y eventos | Edición sin código |
| 157 | `funcion/metricas` | Métricas internas que respetan la privacidad (sin rastreo de terceros) | Panel de métricas |
| 158 | `funcion/terminos-privacidad` | Páginas legales (envíos, aduanas, datos) | Publicadas |

### Fase 12 · Calidad y lanzamiento (PR-159 a PR-168)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 159 | `funcion/pwa` | Instalable en el teléfono, ícono, pantalla de inicio | PWA válida |
| 160 | `funcion/accesibilidad` | WCAG AA: contraste, teclado, lectores de pantalla | Auditoría aprobada |
| 161 | `funcion/pruebas-e2e` | Playwright: registro, trueque, cata, regalo | Flujos críticos cubiertos |
| 162 | `funcion/pruebas-dispositivos` | Matriz de pruebas en PC, tablet y teléfono (gama baja) | Sin fallos visuales |
| 163 | `funcion/rendimiento-final` | Core Web Vitals en verde | LCP < 2,5 s en móvil |
| 164 | `funcion/auditoria-seguridad` | OWASP Top 10 + revisión de dependencias | Hallazgos resueltos |
| 165 | `funcion/respaldos-bd` | Respaldos automáticos de la base de datos | Restauración probada |
| 166 | `funcion/monitoreo` | Registro de errores y alertas | Alertas activas |
| 167 | `funcion/manual-admin` | Guía de uso para la cafetería | Manual listo |
| 168 | `version/1.0` | Notas de versión y fusión a `main` | **v1.0 publicada** |

### Fase 13 · Tostaduría (futuro, PR-169 a PR-174)

| PR | Rama | Objetivo y tareas | Terminado cuando |
|---|---|---|---|
| 169 | `funcion/tostaduria-seccion` | Activar la sección con su escena cinematográfica | Sección visible |
| 170 | `escena/tostador` | Escena del tambor tostador 3D con cambio de color | Escena lista |
| 171 | `funcion/perfiles-tueste` | Mostrar los perfiles de tueste de la casa | Perfiles visibles |
| 172 | `funcion/cafe-casa-comunidad` | El café de la casa entra a catas comunitarias (sin venta) | Catas visibles |
| 173 | `funcion/talleres-tueste` | Eventos de talleres de tueste | Inscripción a eventos |
| 174 | `funcion/integracion-asistente` | Conexión opcional con `asistente-administrativo` (lotes y costos) | Integración documentada |

---

## 18. Hitos

| Versión | Al terminar | Resultado |
|---|---|---|
| v0.0.x | PR-014 | Base técnica |
| v0.0.5 | PR-040 | Motor cinematográfico |
| **v0.1** | **PR-047** | **Sitio de la cafetería en línea** |
| v0.2 | PR-098 | Trueque funcional |
| v0.3 | PR-136 | Catas + IA |
| v0.4 | PR-158 | Marcas, comunidad, moderación |
| v1.0 | PR-168 | Lanzamiento |
| v1.x | PR-174 | Tostaduría |

---

## 19. Decisiones pendientes

1. **Límite por defecto:** 250 g, 500 g o 900 g (siempre menos de 1 kg).
2. **¿Intercambio internacional desde el lanzamiento,** o primero nacional?
3. **Dónde corre el trabajador IA:** PC de la cafetería (gratis) o un VPS económico.
4. **Fotografía:** ¿sesión fotográfica propia de la cafetería? (muy recomendado para las escenas).
5. **Modelos 3D:** libres (CC0) o encargados a medida (grano y taza con identidad propia).
6. **Nombre comercial** de la web (el repo seguirá como `grano-a-taza`).
7. **¿Sonido ambiente** opcional, o sin sonido?
8. **Nombres de los veredictos:** ¿te convencen *Cereza Madura / Grano Noble / Grano Honesto / Grano Cansado / Grano con Defectos*?
