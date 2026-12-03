# Arquitectura prevista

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

| Capa                           | Tecnología                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| Framework                      | **Next.js (App Router) + TypeScript**                                              |
| Estilos                        | **Tailwind CSS**                                                                   |
| Animación por scroll           | **GSAP + ScrollTrigger** (escenas fijadas, líneas de tiempo)                       |
| Scroll suave                   | **Lenis**                                                                          |
| 3D                             | **React Three Fiber + Drei** (glTF comprimido con Draco/KTX2)                      |
| Micro-interacciones            | **Motion (Framer Motion)**                                                         |
| Transiciones entre páginas     | **View Transitions API** + Motion                                                  |
| Shaders                        | GLSL (vapor, brillo del grano)                                                     |
| Autenticación                  | **Auth.js v5** (Google + correo con enlace mágico)                                 |
| Base de datos                  | **PostgreSQL** (Neon o Supabase, plan gratuito) + **Prisma**                       |
| Imágenes                       | **Cloudinary** o Supabase Storage + `next/image`                                   |
| Tiempo real (chat del acuerdo) | Supabase Realtime o Pusher (plan gratuito)                                         |
| Correo                         | **Resend**                                                                         |
| Validación                     | **Zod**                                                                            |
| Mapa                           | **Leaflet + OpenStreetMap**                                                        |
| IA                             | **Ollama** (Qwen 3 1.7B/4B o Gemma 3 4B) + embeddings (EmbeddingGemma / bge-small) |
| Trabajador IA                  | **Node.js/TypeScript** en **Docker**                                               |
| Pruebas                        | **Vitest** (unidad), **Playwright** (extremo a extremo)                            |
| Hosting web                    | **Vercel** (plan gratuito para empezar)                                            |

---

## Límites de la primera entrega

PR-001 a PR-009 establecen la base de desarrollo. No implementan cuentas, base de datos, trueques, IA ni escenas cinematográficas. Next.js conserva los nombres de archivo obligatorios del framework; las funciones, carpetas propias y textos se escriben en español.
