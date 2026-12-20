# Dudas pendientes

Solo queda **contenido real** por definir. El sitio funciona con valores provisorios, y cada uno se cambia en un solo archivo.

| Duda | Valor provisorio | Dónde se cambia |
|------|------------------|-----------------|
| ¿Cómo se llama el equipo/estudio? | "Cuatro Estudio" (monograma "C4") | `src/compartido/configuracion/datosEstudio.ts`, `index.html` (`<title>`) y `public/favicon.svg` |
| ¿Qué correo de contacto usamos? | `contacto@cuatroestudio.dev` (no existe) | `datosEstudio.ts` |
| ¿Qué herramientas usa cada integrante? | Inferidas de su rol (p. ej. Docker / GitHub Actions / Python para Ramiro) | `src/modulos/integrantes/datos/integrantesDatos.ts` |
| ¿Cuáles son los proyectos reales de cada uno? | Tres de ejemplo por persona, con textos en lorem ipsum | `src/modulos/proyectos/datos/proyectosDeEjemplo.ts` |
| ¿Cuál es el repositorio de cada proyecto? | "Ver en GitHub" apunta al **perfil** de GitHub del integrante | Campo `repositorio` de cada proyecto |
| ¿Hay capturas de los proyectos? | Ilustración isométrica generada en CSS | Campo `imagen` de cada proyecto |
| ¿Qué servicios ofrecemos? | Diseño UI/UX, Desarrollo web, Sistemas a medida, Mantenimiento | `src/modulos/inicio/datos/contenidoInicio.ts` |
| ¿Prometemos "respuesta en menos de 48 h hábiles"? | Sí, en la sección de contacto | `contenidoInicio.ts` |
| ¿Queremos un formulario de contacto real? | Botón `mailto:` (Formspree, EmailJS o backend propio son opciones) | `src/modulos/inicio/componentes/SeccionContacto/` |
| ¿Agregamos SEO para compartir en redes (Open Graph, sitemap)? | Solo `description` y `robots.txt`. Open Graph y sitemap necesitan el **dominio definitivo** | `index.html` y `public/` |
