# Dudas pendientes

Decisiones que tomé por mi cuenta mientras trabajaba solo, para revisarlas juntos. Cada una está implementada con un valor provisorio y se puede cambiar en un solo archivo.

## Prioridad alta (contenido real)

| # | Duda | Valor provisorio | Dónde se cambia |
|---|------|------------------|-----------------|
| 1 | ¿Cómo se llama el equipo/estudio? | "Cuatro Estudio" (monograma "C4") | `src/compartido/configuracion/datosEstudio.ts`, `index.html` (`<title>`) y `public/favicon.svg` |
| 2 | ¿Qué correo de contacto usamos? | `contacto@cuatroestudio.dev` (no existe) | `datosEstudio.ts` |
| 3 | ~~¿Qué redes mostramos y con qué URL?~~ | **Resuelto:** GitHub, LinkedIn e Instagram personales en el perfil de cada integrante; se quitaron del pie | `integrantesDatos.ts` (`redes`) |
| 4 | ~~¿Cuál es el rol real de cada integrante?~~ | **Resuelto:** roles y responsabilidades definidos por el equipo | `src/modulos/integrantes/datos/integrantesDatos.ts` |
| 5 | Herramientas de cada uno | Descripción y especialidades salen de las responsabilidades. Las **herramientas** siguen siendo provisorias (p. ej. Docker / GitHub Actions / Python para Ramiro) | `integrantesDatos.ts` |
| 6 | ¿Cuáles son los proyectos reales de cada uno? | Tres de ejemplo por persona ("Plataforma web", "Panel de métricas", "Sistema de gestión") con lorem ipsum | `src/modulos/proyectos/datos/proyectosDeEjemplo.ts` |
| 7 | ¿Qué servicios ofrecemos? | Diseño UI/UX, Desarrollo web, Sistemas a medida, Mantenimiento | `src/modulos/inicio/datos/contenidoInicio.ts` |
| 8 | ¿Prometemos "respuesta en menos de 48 h hábiles"? | Sí, en la sección de contacto | `contenidoInicio.ts` |

## Diseño

| # | Duda | Qué decidí | Alternativa |
|---|------|------------|-------------|
| 9 | No pude abrir los links de Pinterest: Pinterest bloquea la lectura automática | Me guié por las 4 imágenes adjuntas: grilla editorial, columnas de artistas, franjas diagonales y lujo oscuro | Mandarme capturas o el link original (Dribbble/Behance) de esos pines |
| 10 | Color de Santiago | **En prueba:** tema `naranja` (acento `#ff8c5a` y fondos cálidos), porque el negro quedaba "muerto" | Volver a `grafito` o probar otro: se cambia `idTema` en `integrantesDatos.ts` |
| 11 | Tonos de Celeste/Azul/Morado | `#8ed1f2` / `#6e91ff` / `#aa8dfa`, con fondos levemente teñidos | Ajustarlos en `src/modulos/tema/dominio/temas.ts` |
| 12 | Las fotos tienen fondo gris de estudio | En la galería van en escala de grises y se colorean al pasar el cursor. En el perfil el retrato va casi a color, con el borde inferior fundido | Recortar los fondos (PNG sin fondo) para un look más "editorial" |
| 13 | Grano tipo película sobre el sitio | Opacidad 4,5 %, casi imperceptible | Quitarlo si lo sienten como "ruido visual" (`GranoPelicula`) |
| 14 | Velocidad general | Animaciones de 0,35 a 0,8 s, cortina de ~0,9 s ida y vuelta, scroll `lerp 0.13` | Más rápido: bajar `duraciones` en `compartido/animaciones/configuracion.ts` |
| 15 | Al entrar directo a un perfil por URL, el tema pasa de "base" al del integrante en 0,9 s | Lo dejé así porque refuerza la idea de "cambio de tono" | Arrancar ya con el tema del integrante (requiere leer la ruta en `ProveedorTema`) |

## Estructura y contenido

| # | Duda | Qué decidí |
|---|------|------------|
| 16 | Idioma del sitio | Español neutro (sin voseo) en toda la interfaz. ¿Quieren voseo rioplatense o una versión en inglés (i18n)? |
| 17 | URL de los perfiles | `/equipo/santiago-ayala`. ¿Prefieren `/santiago` o `/integrantes/...`? Se cambia en `src/modulos/navegacion/rutas.ts` |
| 18 | Orden de los integrantes | El del pedido: Santiago, Máximo, Ramiro, Lucas. ¿Alfabético por apellido? |
| 19 | Comentarios del código | En español, para que coincidan con los nombres en español |
| 20 | Nombres que React obliga a mantener en inglés | Prefijo `use` de los hooks y props nativas (`className`, `children`, `onClick`). El resto está en español |
| 21 | Hosting | No definido. Vercel o Netlify necesitan una regla de *rewrite* para la SPA (ver README §11). ¿Dónde lo publicamos? |
| 22 | Formulario de contacto | Por ahora es un `mailto:`. ¿Quieren un formulario real (Formspree, EmailJS o backend propio)? |
| 23 | Enlace a GitHub de cada proyecto | El botón "Ver en GitHub" apunta, por ahora, al **perfil** de GitHub del integrante. Hace falta la URL de cada repositorio |
| 29 | Capturas de los proyectos | Mientras no haya imágenes, se muestra una ilustración isométrica en CSS. ¿Tienen capturas para cada proyecto? |
| 24 | ¿Agregamos SEO (Open Graph, sitemap) y analítica? | No se agregó nada todavía |

## Técnicas

| # | Duda | Qué decidí |
|---|------|------------|
| 25 | Había otro `vite dev` corriendo en el puerto 5173 | No lo detuve: probé el sitio sobre ese mismo servidor |
| 26 | Activé `"strict": true` en `tsconfig.app.json` (antes no estaba) | ¿Lo mantenemos? Recomiendo que sí |
| 27 | Borré los archivos de la plantilla de Vite (`App.tsx`, `App.css`, `index.css`, `assets/`, `public/icons.svg`) | Siguen en el historial de git |
| 28 | No hice commits | Quedó todo en el árbol de trabajo para que lo revisen primero |
