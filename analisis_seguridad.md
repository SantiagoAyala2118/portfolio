# Análisis de seguridad

Revisión del portfolio según el [OWASP Top 10:2025](https://top10.owasp.org/2025/). Fecha: 26 de diciembre de 2026.

**Resultado:** no quedan riesgos altos en el código. Falta activar algunas protecciones en las cuentas de GitHub y AWS, explicadas en la [guía de despliegue](./guia_despliegue.md).

## Qué se protege

Es un sitio **estático**: no tiene backend, login, base de datos, formularios ni cookies. Un atacante no tiene un servidor propio que vulnerar. Lo que sí importa es:

- **Lo que publicamos:** enlaces, datos de contacto y archivos.
- **Lo que instalamos:** las dependencias de npm y las acciones del CI.
- **Quién puede publicar:** las cuentas de GitHub y AWS.

## Riesgos, de mayor a menor

| Nivel | Riesgo | OWASP | Mitigación | Estado |
|-------|--------|-------|------------|--------|
| Alto | El correo de contacto usaba un dominio sin registrar: quien lo comprara recibiría los mensajes de los clientes | A06 | Se quitó. El botón lleva a los perfiles hasta tener una casilla real | ✅ Resuelto |
| Medio | `main` acepta cambios directos, que se publicarían sin revisión | A08 | Regla de protección de rama | ⏳ [Guía, paso 2](./guia_despliegue.md#paso-2--proteger-la-rama-main) |
| Medio | Una cuenta de GitHub o AWS robada permite publicar cualquier cosa | A07 | Verificación en dos pasos (MFA) | ⏳ [Guía, paso 1](./guia_despliegue.md#paso-1--preparar-las-cuentas) |
| Medio | Las acciones del CI se fijaban por etiqueta y nadie vigilaba las dependencias | A03 | SHA fijo, instalación sin scripts, `npm audit`, firmas de npm y Dependabot | ✅ Resuelto |
| Medio | Un error al renderizar dejaba la pantalla en blanco | A10 | `LimiteErrores` muestra una salida sin exponer detalles técnicos | ✅ Resuelto |
| Bajo | Un enlace "Ver sitio" apuntaba a un servicio inexistente | A02 | Se quitó hasta que vuelva a estar en línea | ✅ Resuelto |
| Bajo | La CSP era más permisiva de lo necesario y nada avisaba si desaparecía | A02 | Parte de `default-src 'none'` y se verifica en cada build | ✅ Resuelto |
| Bajo | `.gitignore` no cubría `.env` ni claves | A04 | Agregados | ✅ Resuelto |
| Bajo | No había avisos ante fallas o vulnerabilidades nuevas | A09 | CI semanal. Los avisos de GitHub y AWS se activan en la guía | ⏳ Parcial |
| Bajo | Otra web podría mostrar la nuestra dentro de un marco (*clickjacking*) | A02 | Ver "Riesgos aceptados" | ☑️ Aceptado |

### Riesgos aceptados

- **Sin cabeceras HTTP propias.** El nuevo Amplify [no las permite en sitios estáticos](https://docs.aws.amazon.com/amplify/latest/userguide/custom-headers.html), y `frame-ancestors` no funciona dentro de un `<meta>`. Sin login, formularios ni datos personales, engañar a alguien con un marco no le da nada al atacante. **Hay que revisarlo si algún día se agrega un formulario o un login.**
- **HTTPS no depende de esas cabeceras:** los navegadores exigen HTTPS en todo el dominio `.app`. Con un dominio propio de otra terminación habría que volver a evaluarlo.
- **`style-src 'unsafe-inline'`:** React y Motion animan con estilos en línea. Los scripts en línea sí están bloqueados.

## Las diez categorías

| Categoría | Situación en este proyecto |
|-----------|----------------------------|
| **A01** Control de acceso | No aplica: todo el contenido es público |
| **A02** Configuración insegura | CSP estricta y verificada. No se publican mapas de código |
| **A03** Cadena de suministro | Lockfile, `npm ci --ignore-scripts`, auditoría, firmas y Dependabot |
| **A04** Fallas criptográficas | Solo HTTPS. No se encontraron claves en el código ni en el historial |
| **A05** Inyección | Sin `innerHTML`, `eval` ni HTML dinámico. La URL solo se compara con los perfiles existentes |
| **A06** Diseño inseguro | Superficie mínima. No se usan datos de contacto de relleno |
| **A07** Autenticación | El sitio no tiene login. Se protegen las cuentas que lo publican |
| **A08** Integridad | Sin recursos de terceros. Protección de `main` y CI obligatorio |
| **A09** Registro y alertas | CI semanal, avisos de GitHub y registro de despliegues de AWS |
| **A10** Condiciones excepcionales | Límite de errores, página 404 y recarga ante versiones nuevas. Si el build falla, no se publica |

## Controles automáticos

| Control | Cuándo corre | Qué detecta |
|---------|--------------|-------------|
| `scripts/verificarSeguridad.mjs` | Después de cada `npm run build`, también en Amplify | CSP ausente o debilitada, recursos externos, archivos inesperados y claves |
| CI, `Dependencias` | En cada push y todos los lunes | Vulnerabilidades altas o críticas y paquetes sin firma válida |
| Dependabot | Una vez por semana | Versiones nuevas, con 7 días de espera para evitar paquetes recién comprometidos |

## Cuándo repetir este análisis

Al agregar un formulario, un login, un backend, un servicio externo (analíticas, fuentes, mapas) o un dominio propio.
