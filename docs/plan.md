# Plan de entregas

Los identificadores PR-XXX son los del plan, independientes del número que GitHub asigna. PR-001 se aplica directamente en main. PR-002 a PR-009 se presentan para revisión; la documentación de una función futura no significa que esté implementada.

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
