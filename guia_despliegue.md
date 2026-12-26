# Guía de despliegue en AWS Amplify

Esta guía publica el portfolio en internet con **AWS Amplify**. Al terminar tendrás una URL pública terminada en `amplify.app`, que se actualiza sola con cada cambio en `main`.

- **Tiempo:** unos 30 minutos la primera vez.
- **Instalación:** ninguna. Todo se hace desde el navegador.
- **Costo:** USD 0 con el plan Basic.

> AWS cambia los textos de su consola con frecuencia. Si un botón no se llama igual, busca el más parecido. Pasos contrastados con la documentación oficial el 26/12/2026.

## Recorrido

1. [Preparar las cuentas](#paso-1--preparar-las-cuentas)
2. [Proteger la rama `main`](#paso-2--proteger-la-rama-main)
3. [Conectar GitHub con Amplify](#paso-3--conectar-github-con-amplify)
4. [Configurar y publicar](#paso-4--configurar-y-publicar)
5. [Verificar](#paso-5--verificar)
6. [Completar el portfolio](#paso-6--completar-el-portfolio)

---

## Paso 1 — Preparar las cuentas

Quien controla estas cuentas controla el sitio. Es la protección más importante de toda la guía.

**GitHub**

- [ ] Activar la verificación en dos pasos: **Settings → Password and authentication**. Conviene que lo hagan los cuatro.
- [ ] En el repositorio, **Settings → Advanced Security**: activar **Dependabot alerts**, **Dependabot security updates** y **Secret Protection** con **Push protection**, si aparecen disponibles.

**AWS** (<https://console.aws.amazon.com>)

- [ ] Activar MFA en el usuario raíz: nombre de la cuenta, arriba a la derecha → **Security credentials**.
- [ ] No usar el usuario raíz para el día a día: crear otro usuario, también con MFA, y entrar con ese.
- [ ] Crear una alerta de gasto: **Billing and Cost Management → Budgets → Create budget → Use a template (simplified) → Zero spend budget**, con tu correo.

---

## Paso 2 — Proteger la rama `main`

Todo lo que llega a `main` se publica. Esta regla obliga a pasar antes por un pull request y por el CI.

1. Unir los cambios pendientes: crear un **pull request** de `feat/portfolio-equipo` hacia `main`, esperar el CI en verde y hacer **Merge**.
2. En el repositorio, ir a **Settings → Rulesets → New ruleset → New branch ruleset**.
3. Completar:

| Campo | Valor |
|-------|-------|
| Ruleset name | `proteger-main` |
| Enforcement status | **Active** |
| Target branches | **Add a target → Include default branch** |
| Restrict deletions | Activado |
| Block force pushes | Activado |
| Require a pull request before merging | Activado |
| Require status checks to pass | Activado, con los dos checks de abajo |

4. En los checks, buscar y agregar con **+**:
   - `Verificar (Node mínimo 22.22)`
   - `Verificar (Node de .nvmrc)`
5. Hacer clic en **Create**.

> El check `Dependencias` queda fuera a propósito: puede fallar por una vulnerabilidad recién publicada, sin relación con tu cambio. Si está en rojo, hay que revisarlo, pero no bloquea.

---

## Paso 3 — Conectar GitHub con Amplify

1. Abrir la consola del **nuevo Amplify**: <https://us-east-2.console.aws.amazon.com/amplifygen3/home>
2. En **Create app**, elegir **Deploy from GitHub**.
3. GitHub pide instalar Amplify en tu cuenta. Elegir **Only select repositories** y marcar **solo `portfolio`**.

> ⚠️ No elijas **All repositories**: le daría acceso a todos tus repositorios, incluso a los que crees en el futuro.

> **¿La pantalla menciona "Amplify Hosting" o `amplify.yml`?** Es la versión anterior. Vuelve a entrar con el enlace del punto 1.

---

## Paso 4 — Configurar y publicar

1. Elegir el repositorio **`portfolio`** y completar:

| Campo | Valor |
|-------|-------|
| Branch | `main` |
| App name | `portfolio` |
| **Root directory** | **`portfolio`** (viene como `./` y hay que cambiarlo) |
| Framework | Vite (debería detectarlo solo) |
| Install command | `npm ci --ignore-scripts` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Variables de entorno | Ninguna |
| Rol de IAM | El que viene por defecto |

2. Hacer clic en **Create and Deploy** y esperar. AWS estima entre 5 y 10 minutos.
3. Copiar la URL pública.

Si los comandos no coinciden no pasa nada: `portfolio/amplify.jsonc` tiene prioridad sobre la consola. **Root directory es el único imprescindible**, porque le indica a Amplify dónde está ese archivo.

---

## Paso 5 — Verificar

**Funcionamiento**

- [ ] La página de inicio carga, con las fotos del equipo.
- [ ] Al elegir un integrante aparece la transición plateada y se abre su perfil.
- [ ] En un perfil, **recargar con F5**: vuelve a cargar, sin error 404.
- [ ] Abrir `/una-ruta-que-no-existe`: aparece "Esta página no existe", la del sitio.
- [ ] Los proyectos abren su detalle y "Ver en GitHub" funciona.
- [ ] Se ve bien en el celular.

**Seguridad**

- [ ] La dirección empieza con `https://`.
- [ ] En **F12 → Console** no hay errores en rojo.
- [ ] En **F12 → Elements**, dentro de `<head>`, está `Content-Security-Policy` con `default-src 'none'`.
- [ ] Abrir `/.env` y `/package.json`: no muestran el contenido de ningún archivo.
- [ ] En **Amplify plan**, el plan es **Basic**.

> Si analizas el sitio en una web como securityheaders.com, la nota será baja. Es esperable: el nuevo Amplify no permite cabeceras propias en sitios estáticos. El motivo por el que se aceptó está en el [análisis de seguridad](./analisis_seguridad.md#riesgos-aceptados).

---

## Paso 6 — Completar el portfolio

Con la URL definitiva:

1. En `portfolio/src/modulos/proyectos/datos/proyectosSantiago.ts`, agregar `sitio: 'https://…'` al proyecto "Portfolio del equipo".
2. Revisar los pendientes de [`DUDAS.md`](./portfolio/DUDAS.md): correo de contacto, nombre del estudio y vista previa para redes.
3. Subir el cambio en una rama y abrir un pull request. Al unirlo a `main`, se publica solo.

---

## Mantenimiento

### Volver a la versión anterior

Si una publicación sale mal: **Deployments →** elegir el despliegue activo **→ Actions → Rollback**. Tarda entre 5 y 10 segundos y no hace falta compilar. Después corrige el error con calma, en una rama.

### Ramas y versiones de prueba

Amplify también publica **las demás ramas** en un entorno `preview`, con su propia URL. Sirve para probar, pero ten en cuenta:

- **La URL es pública:** no subas a ninguna rama algo que no pueda verse.
- **Cada compilación consume cupo.** Para no publicar un cambio, por ejemplo de documentación, incluye `[skip amplify]` en el mensaje del commit.
- **Pull requests de desconocidos:** quedan en espera de tu autorización. No los autorices sin leer todo el código: se ejecutaría en tu cuenta.

### Actualizaciones de Dependabot

Una vez por semana puede abrir un pull request con versiones nuevas. Si el CI está en verde, revísalo y únelo. Si actualiza una versión **mayor** (por ejemplo, de la 8 a la 9), prueba antes el sitio.

### Costos

El plan Basic incluye por mes 100 GB de transferencia, 1 millón de solicitudes y 5 vCPU-horas de cómputo, que se usan al compilar. Si el cómputo se agota, **se pausa hasta el mes siguiente, no se cobra**: el riesgo es no poder publicar, no una factura. [Precios actualizados](https://aws.amazon.com/amplify/pricing/).

### Dominio propio (opcional)

**Domains → Add custom domain**, y seguir los registros DNS que indica la consola. El certificado HTTPS se crea y renueva solo.

### Dar de baja el sitio

**Settings → Delete app**. No se puede deshacer, pero el código sigue en GitHub. Quita también el acceso en GitHub: **Settings → Applications → Installed GitHub Apps**.

---

## Problemas frecuentes

Los registros de cada compilación están en **Deployments →** elegir el despliegue.

| Lo que ves | Por qué pasa | Qué hacer |
|------------|--------------|-----------|
| No encuentra `package.json` | *Root directory* quedó en `./` | **Settings → Build settings → Source configuration → Edit**: poner `portfolio` y volver a desplegar |
| `npm ci` dice que el lockfile no coincide | `package-lock.json` desactualizado | En tu PC, dentro de `portfolio/`: `npm install`, y subir el `package-lock.json` |
| **`✖ El build no pasó el control de seguridad`** | Se agregó un recurso externo, un archivo inesperado o una clave | El mensaje dice cuál. Si es una clave real, **anúlala** en su servicio: borrarla del código no alcanza |
| **Error 404 al recargar** un perfil | Amplify no leyó `portfolio/amplify.jsonc` | Revisar *Root directory* y que el archivo conserve `spa_fallback` |
| Un recurso nuevo no carga y la consola dice *"Refused to load…"* | La CSP lo bloqueó | Si es necesario y confiable, sumarlo en `politicaSeguridad`, en `portfolio/vite.config.ts` |
| Aparece "Algo salió mal" | Falló un componente | **F12 → Console** muestra el error. Si es urgente, volver a la versión anterior |
| No se ven los cambios | El navegador guardó la versión previa | Recargar con **Ctrl + F5** |
| El CI falla en GitHub | Un paso falló en Linux | Pestaña **Actions**: el paso en rojo dice cuál |

---

## Glosario

| Término | Qué significa |
|---------|---------------|
| **Build** | Convierte el código en los archivos finales del sitio (carpeta `dist/`) |
| **CI** | Verificaciones automáticas en cada push |
| **CSP** | *Content Security Policy*: le indica al navegador qué recursos puede cargar el sitio |
| **MFA** | Segundo paso al iniciar sesión, además de la contraseña |
| **Preview** | Versión de prueba de una rama, con su propia URL |
| **Root directory** | Subcarpeta del repositorio donde vive la app (`portfolio/`) |
| **SPA** | Un solo `index.html` que resuelve todas las rutas en el navegador |

## Fuentes

- [Crear y publicar una app](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-app.html)
- [Archivo `amplify.jsonc`](https://docs.aws.amazon.com/amplify/latest/userguide/yml-specification-syntax.html)
- [Publicación continua y ramas](https://docs.aws.amazon.com/amplify/latest/userguide/continuous-deployment.html)
- [Volver a una versión anterior](https://docs.aws.amazon.com/amplify/latest/userguide/instant-rollback.html)
- [Planes y límites de gasto](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html)
