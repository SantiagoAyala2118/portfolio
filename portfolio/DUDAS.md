# Dudas pendientes

Solo queda **contenido real** por definir. El sitio funciona con valores provisorios, y cada uno se cambia en un solo archivo.

| Duda | Valor provisorio | Dónde se cambia |
|------|------------------|-----------------|
| ¿Cómo se llama el equipo/estudio? | "Cuatro Estudio" (monograma "C4") | `src/compartido/configuracion/datosEstudio.ts`, `index.html` (`<title>`) y `public/favicon.svg` |
| ¿Qué correo de contacto usamos? | `contacto@cuatroestudio.dev` (no existe) | `datosEstudio.ts` |
| ¿Qué herramientas usa cada integrante? | Inferidas de su rol (p. ej. Docker / GitHub Actions / Python para Ramiro) | `src/modulos/integrantes/datos/integrantesDatos.ts` |
| ¿Cuáles son los proyectos reales de Santiago y Máximo? | De ejemplo, con textos en lorem ipsum. Ya están cargados los de Lucas y Ramiro | `src/modulos/proyectos/datos/` (un archivo por integrante, como `proyectosLucas.ts`) |
| ¿Lucas confirma los textos de AnimaForge? | Breves, basados solo en lo que muestra la página de ingreso. Falta saber si el repositorio es público | `src/modulos/proyectos/datos/proyectosLucas.ts` |
| ¿Cuál es el repositorio de cada proyecto? | En los proyectos de ejemplo, "Ver en GitHub" apunta al **perfil** del integrante | Campo `repositorio` de cada proyecto |
| ¿Ramiro reactiva el sitio de Catán Shinobi en Render? | "Ver sitio" apunta a `catan-jqnb.onrender.com`, que hoy responde **"Service Suspended"**. Si no vuelve, quitar `sitio` | `src/modulos/proyectos/datos/proyectosRamiro.ts` |
| ¿Hay capturas de los proyectos? | Biblioteca IPF y los de Ramiro ya tienen las suyas; falta la de AnimaForge y las del resto. Mientras tanto se muestra la ilustración en CSS | `src/capturas/` y campo `capturas` de cada proyecto |
| ¿Qué servicios ofrecemos? | Diseño UI/UX, Desarrollo web, Sistemas a medida, Mantenimiento | `src/modulos/inicio/datos/contenidoInicio.ts` |
| ¿Prometemos "respuesta en menos de 48 h hábiles"? | Sí, en la sección de contacto | `contenidoInicio.ts` |
| ¿Queremos un formulario de contacto real? | Botón `mailto:` (Formspree, EmailJS o backend propio son opciones) | `src/modulos/inicio/componentes/SeccionContacto/` |
| ¿Agregamos SEO para compartir en redes (Open Graph, sitemap)? | Solo `description` y `robots.txt`. Open Graph y sitemap necesitan el **dominio definitivo** | `index.html` y `public/` |
