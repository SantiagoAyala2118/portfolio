# Análisis de seguridad

Revisión del portfolio según el [OWASP Top 10:2025](https://top10.owasp.org/2025/). Fecha: 29 de diciembre de 2026.

**Resultado:** no quedan riesgos altos en el código. Falta confirmar la verificación en dos pasos y los avisos en GitHub, explicados en la [guía de despliegue](./guia_despliegue.md).

## Qué se protege

Es un sitio **estático**: no tiene backend, login, base de datos, formularios ni cookies. Un atacante no tiene un servidor propio que vulnerar. Lo que sí importa es:

- **Lo que publicamos:** enlaces, datos de contacto y archivos.
- **Lo que instalamos:** las dependencias de npm y las acciones del CI.
- **Quién puede publicar:** las cuentas de GitHub y Cloudflare.

## Riesgos, de mayor a menor

| Nivel | Riesgo | OWASP | Mitigación | Estado |
|-------|--------|-------|------------|--------|
| Alto | El correo de contacto usaba un dominio sin registrar: quien lo comprara recibiría los mensajes de los clientes | A06 | Se usa `hola@mateydeploy.com`, en un dominio propio que reenvía al Gmail del equipo | ✅ Resuelto |
| Alto | Si el dominio se vence o alguien entra a la cuenta que lo administra, se pierden el sitio y el correo | A07 | Renovación automática y verificación en dos pasos en Cloudflare y en el Gmail del equipo | ✅ Resuelto |
| Medio | `http://mateydeploy.com` mostraba el sitio sin cifrar en la primera visita | A04 | **Always Use HTTPS** activado: toda visita pasa a `https://` ([guía, paso 5](./guia_despliegue.md#paso-5--conectar-el-dominio-y-el-correo)) | ✅ Resuelto |
| Bajo | Otra persona podía enviar correos que simularan salir de `@mateydeploy.com` | A02 | Registro DMARC publicado: pide rechazarlos ([guía, paso 5](./guia_despliegue.md#paso-5--conectar-el-dominio-y-el-correo)) | ✅ Resuelto |
| Medio | `main` aceptaba cambios directos, que se publicaban sin revisión | A08 | Regla de protección de rama: pull request y CI obligatorios | ✅ Resuelto |
| Medio | Una cuenta de GitHub o Cloudflare robada permite publicar cualquier cosa | A07 | Verificación en dos pasos (MFA) | ⏳ Activa en Cloudflare. Falta confirmar GitHub ([guía, paso 1](./guia_despliegue.md#paso-1--preparar-las-cuentas)) |
| Medio | Las acciones del CI se fijaban por etiqueta y nadie vigilaba las dependencias | A03 | SHA fijo, instalación sin scripts, `npm audit`, firmas de npm y Dependabot | ✅ Resuelto |
| Medio | Un error al renderizar dejaba la pantalla en blanco | A10 | `LimiteErrores` muestra una salida sin exponer detalles técnicos | ✅ Resuelto |
| Bajo | Un enlace "Ver sitio" apuntaba a un servicio inexistente | A02 | Se quitó hasta que vuelva a estar en línea | ✅ Resuelto |
| Bajo | La CSP era más permisiva de lo necesario y nada avisaba si desaparecía | A02 | Parte de `default-src 'none'` y se verifica en cada build | ✅ Resuelto |
| Bajo | `.gitignore` no cubría `.env` ni claves | A04 | Agregados | ✅ Resuelto |
| Bajo | No había avisos ante fallas o vulnerabilidades nuevas | A09 | CI semanal. Los avisos de GitHub se activan en la guía | ⏳ Parcial |
| Bajo | Otra web podría mostrar la nuestra dentro de un marco (*clickjacking*) | A02 | Cabeceras `frame-ancestors 'none'` y `X-Frame-Options: DENY` | ✅ Resuelto |

### Riesgos aceptados

- **`style-src 'unsafe-inline'`:** React y Motion animan con estilos en línea. Los scripts en línea sí están bloqueados.
- **Las versiones de prueba son públicas.** Cloudflare publica cada rama con su propia URL. El repositorio también es público, así que no exponen nada nuevo. Se pueden desactivar (ver la guía).
- **Cloudflare descarga Wrangler, su herramienta oficial, en cada publicación**, sin una versión fijada por el proyecto. Para fijarla, se puede indicar en el *Deploy command*: `npx wrangler@<versión> deploy`.

## Las diez categorías

| Categoría | Situación en este proyecto |
|-----------|----------------------------|
| **A01** Control de acceso | No aplica: todo el contenido es público |
| **A02** Configuración insegura | CSP estricta y cabeceras HTTP, ambas verificadas. No se publican mapas de código |
| **A03** Cadena de suministro | Lockfile, `npm ci --ignore-scripts`, auditoría, firmas y Dependabot |
| **A04** Fallas criptográficas | Solo HTTPS: `http://` redirige siempre y HSTS lo exige. No se encontraron claves en el código ni en el historial |
| **A05** Inyección | Sin `innerHTML`, `eval` ni HTML dinámico. La URL solo se compara con los perfiles existentes |
| **A06** Diseño inseguro | Superficie mínima. No se usan datos de contacto de relleno |
| **A07** Autenticación | El sitio no tiene login. Se protegen las cuentas que lo publican |
| **A08** Integridad | Sin recursos de terceros. Protección de `main` y CI obligatorio |
| **A09** Registro y alertas | CI semanal, avisos de GitHub y registro de despliegues de Cloudflare |
| **A10** Condiciones excepcionales | Límite de errores, página 404 y recarga ante versiones nuevas. Si el build falla, no se publica |

## Controles automáticos

| Control | Cuándo corre | Qué detecta |
|---------|--------------|-------------|
| `scripts/verificarSeguridad.mjs` | Después de cada `npm run build`, también en Cloudflare | CSP o cabeceras ausentes o debilitadas, recursos externos, archivos inesperados y claves |
| CI, `Dependencias` | En cada push y todos los lunes | Vulnerabilidades altas o críticas y paquetes sin firma válida |
| Dependabot | Una vez por semana | Versiones nuevas, con 7 días de espera para evitar paquetes recién comprometidos |

## Cuándo repetir este análisis

Al agregar un formulario, un login, un backend, un servicio externo (analíticas, fuentes, mapas) o al enviar correos desde el dominio.
