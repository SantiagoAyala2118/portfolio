# Dudas pendientes

Solo queda **contenido real** por definir. El sitio funciona con valores provisorios, y cada uno se cambia en un solo archivo.

| Duda | Valor provisorio | Dónde se cambia |
|------|------------------|-----------------|
| ¿Qué herramientas usa cada integrante? | Inferidas de su rol (p. ej. Docker / GitHub Actions / Python para Ramiro) | `src/modulos/integrantes/datos/integrantesDatos.ts` |
| ¿Lucas confirma los textos de AnimaForge? | Basados solo en lo que muestran las capturas. Falta saber si el repositorio es público, para enlazarlo o avisar que es privado | `src/modulos/proyectos/datos/proyectosLucas.ts` |
| ¿Ramiro reactiva el sitio de Catán Shinobi en Render? | Se quitó "Ver sitio" porque `catan-jqnb.onrender.com` responde **404**. Al reactivarlo, volver a agregar `sitio` | `src/modulos/proyectos/datos/proyectosRamiro.ts` |
| ¿Cuándo se publica PGD Evita? | Solo enlaza a GitHub, porque falta el permiso para desplegarlo. Al publicarlo, agregar `sitio` | `src/modulos/proyectos/datos/proyectoEvita.ts` |
| ¿Qué servicios ofrecemos? | Diseño UI/UX, Desarrollo web, Sistemas a medida, Mantenimiento | `src/modulos/inicio/datos/contenidoInicio.ts` |
| ¿Prometemos "respuesta en menos de 48 h hábiles"? | Sí, en la sección de contacto | `contenidoInicio.ts` |
| ¿Queremos un formulario de contacto real? | Botón que abre el correo (Formspree, EmailJS o backend propio son opciones) | `src/modulos/inicio/componentes/SeccionContacto/` |
| ¿Respondemos desde `hola@mateydeploy.com`? | No: la dirección solo recibe y reenvía al Gmail del equipo, que es el que ve el cliente en la respuesta | Panel de Cloudflare y Gmail |
