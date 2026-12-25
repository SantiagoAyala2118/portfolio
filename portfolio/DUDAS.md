# Dudas pendientes

Solo queda **contenido real** por definir. El sitio funciona con valores provisorios, y cada uno se cambia en un solo archivo.

| Duda | Valor provisorio | Dónde se cambia |
|------|------------------|-----------------|
| ¿Cómo se llama el equipo/estudio? | "Cuatro Estudio" (monograma "C4") | `src/compartido/configuracion/datosEstudio.ts`, `index.html` (`<title>`) y `public/favicon.svg` |
| ¿Qué correo de contacto usamos? | `contacto@cuatroestudio.dev` (no existe) | `datosEstudio.ts` |
| ¿Qué herramientas usa cada integrante? | Inferidas de su rol (p. ej. Docker / GitHub Actions / Python para Ramiro) | `src/modulos/integrantes/datos/integrantesDatos.ts` |
| ¿Cuáles son los proyectos propios de Máximo? | Además de PGD Evita, dos de ejemplo con textos en lorem ipsum. Ya están cargados los de Santiago, Ramiro y Lucas | `src/modulos/proyectos/datos/` (un archivo por integrante, como `proyectosLucas.ts`) |
| ¿Lucas confirma los textos de AnimaForge? | Basados solo en lo que muestran las capturas. Falta saber si el repositorio es público, para enlazarlo o avisar que es privado | `src/modulos/proyectos/datos/proyectosLucas.ts` |
| ¿Cuál es el repositorio de cada proyecto? | En los proyectos de ejemplo, "Ver en GitHub" apunta al **perfil** del integrante | Campo `repositorio` de cada proyecto |
| ¿Ramiro reactiva el sitio de Catán Shinobi en Render? | "Ver sitio" apunta a `catan-jqnb.onrender.com`, que hoy responde **"Service Suspended"**. Si no vuelve, quitar `sitio` | `src/modulos/proyectos/datos/proyectosRamiro.ts` |
| ¿Cuándo se publica PGD Evita? | Solo enlaza a GitHub, porque falta el permiso para desplegarlo. Al publicarlo, agregar `sitio` | `src/modulos/proyectos/datos/proyectoEvita.ts` |
| ¿Hay capturas de los proyectos de Máximo? | Se muestra la ilustración en CSS | `src/capturas/` y campo `capturas` de cada proyecto |
| ¿Cuál es la dirección web del portfolio? | El proyecto "Portfolio del equipo" solo enlaza a GitHub. Al publicarlo, agregar `sitio` y renovar sus capturas si cambió el nombre o el diseño | `src/modulos/proyectos/datos/proyectosSantiago.ts` y `src/capturas/portfolio/` |
| ¿Qué servicios ofrecemos? | Diseño UI/UX, Desarrollo web, Sistemas a medida, Mantenimiento | `src/modulos/inicio/datos/contenidoInicio.ts` |
| ¿Prometemos "respuesta en menos de 48 h hábiles"? | Sí, en la sección de contacto | `contenidoInicio.ts` |
| ¿Queremos un formulario de contacto real? | Botón `mailto:` (Formspree, EmailJS o backend propio son opciones) | `src/modulos/inicio/componentes/SeccionContacto/` |
| ¿Agregamos SEO para compartir en redes (Open Graph, sitemap)? | Solo `description` y `robots.txt`. Open Graph y sitemap necesitan el **dominio definitivo** | `index.html` y `public/` |
