# Guía de despliegue en Cloudflare Workers

Esta guía publica el portfolio en internet con **Cloudflare Workers**. Al terminar tendrás una URL pública terminada en `workers.dev`, que se actualiza sola con cada cambio en `main`.

- **Tiempo:** unos 20 minutos la primera vez.
- **Instalación:** ninguna. Todo se hace desde el navegador.
- **Costo:** USD 0 con el plan Free. No hace falta cargar una tarjeta: si te la piden, revisa que no estés contratando un servicio pago.

> Los pasos están contrastados con la documentación oficial al 26/12/2026. Si un botón no se llama igual, busca el más parecido.

## Recorrido

1. [Preparar las cuentas](#paso-1--preparar-las-cuentas)
2. [Unir los cambios y proteger `main`](#paso-2--unir-los-cambios-y-proteger-main)
3. [Conectar GitHub con Cloudflare](#paso-3--conectar-github-con-cloudflare)
4. [Configurar y publicar](#paso-4--configurar-y-publicar)
5. [Verificar](#paso-5--verificar)
6. [Completar el portfolio](#paso-6--completar-el-portfolio)

---

## Paso 1 — Preparar las cuentas

Quien controla estas cuentas controla el sitio. Es la protección más importante de toda la guía.

**GitHub**

- [ ] Activar la verificación en dos pasos: **Settings → Password and authentication**. Conviene que lo hagan los cuatro.
- [ ] En el repositorio, **Settings → Advanced Security**: activar **Dependabot alerts**, **Dependabot security updates** y **Secret Protection** con **Push protection**, si aparecen disponibles.

**Cloudflare**

- [ ] Crear la cuenta en <https://dash.cloudflare.com/sign-up> y confirmar el correo.
- [ ] Activar la verificación en dos pasos: **My Profile → Authentication**. Guarda los códigos de recuperación fuera de la computadora.

---

## Paso 2 — Unir los cambios y proteger `main`

Todo lo que llega a `main` se publica.

1. En GitHub, crear un **pull request** de `feat/portfolio-equipo` hacia `main`.
2. Esperar el CI en verde y hacer **Merge**.
3. En el repositorio, ir a **Settings → Rulesets → New ruleset → New branch ruleset** y completar:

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

Desde ahora, cada cambio pasa por un pull request y por el CI antes de publicarse.

> El check `Dependencias` queda fuera a propósito: puede fallar por una vulnerabilidad recién publicada, sin relación con tu cambio. Si está en rojo, hay que revisarlo, pero no bloquea.

---

## Paso 3 — Conectar GitHub con Cloudflare

1. En <https://dash.cloudflare.com>, ir a **Workers & Pages → Create application** e importar un repositorio de **GitHub**.
2. GitHub pide instalar la app de Cloudflare. Elegir **Only select repositories** y marcar **solo `portfolio`**.
3. Seleccionar el repositorio.

> ⚠️ No elijas **All repositories**: le daría acceso a todos tus repositorios, incluso a los que crees en el futuro.

---

## Paso 4 — Configurar y publicar

1. Completar el formulario:

| Campo | Valor |
|-------|-------|
| Nombre del proyecto | `techbarons`, igual que `name` en [`wrangler.jsonc`](./portfolio/wrangler.jsonc) |
| Rama de producción | `main` |
| Build command | `npm ci --ignore-scripts && npm run build` |
| Deploy command | `npx wrangler deploy` (el valor por defecto) |
| **Root directory** (o *Path*) | **`portfolio`** |

2. En las **variables de build**, agregar una:

| Variable | Valor | Para qué |
|----------|-------|----------|
| `SKIP_DEPENDENCY_INSTALL` | `true` | Evita que Cloudflare instale las dependencias por su cuenta: ya lo hace el *Build command*, sin ejecutar scripts de terceros |

3. Publicar y esperar a que termine.
4. Copiar la URL pública: `techbarons.<subdominio>.workers.dev`. El subdominio es de la cuenta y se cambia en **Workers & Pages**, con **Change** junto a **Your subdomain**.

> **Root directory es lo que más se olvida.** Si queda vacío, Cloudflare no encuentra la app, que vive en la subcarpeta `portfolio/`.

> **No borres `portfolio/wrangler.jsonc`.** Sin ese archivo, Cloudflare configura el proyecto por su cuenta y el despliegue falla.

---

## Paso 5 — Verificar

**Funcionamiento**

- [ ] La página de inicio carga, con las fotos del equipo.
- [ ] Al elegir un integrante aparece la transición plateada y se abre su perfil.
- [ ] En un perfil, **recargar con F5**: vuelve a cargar.
- [ ] Abrir `/una-ruta-que-no-existe`: aparece "Esta página no existe".
- [ ] Los proyectos abren su detalle y "Ver en GitHub" funciona.
- [ ] Se ve bien en el celular.

**Seguridad**

- [ ] La dirección empieza con `https://`.
- [ ] En **F12 → Console** no hay errores en rojo.
- [ ] En **F12 → Network**, recargar, elegir la primera fila y buscar en **Response Headers**: están `x-frame-options: DENY` y `strict-transport-security`.
- [ ] Abrir `/.env` y `/package.json`: aparece una página del sitio, nunca el contenido de un archivo.

---

## Paso 6 — Completar el portfolio

Con la URL definitiva:

1. En `portfolio/src/modulos/proyectos/datos/proyectosSantiago.ts`, agregar `sitio: 'https://…'` al proyecto "Portfolio del equipo".
2. Revisar los pendientes de [`DUDAS.md`](./portfolio/DUDAS.md): correo de contacto, nombre del estudio y vista previa para redes.
3. Subir el cambio en una rama y abrir un pull request. Al unirlo a `main`, se publica solo.

---

## Mantenimiento

Todo está en **Workers & Pages →** elegir el proyecto.

### Volver a una versión anterior

**Deployments →** menú de tres puntos de la versión buena **→ Rollback**. No hace falta compilar, aunque puede tardar un momento en verse en todos lados. Después corrige el error con calma, en una rama.

### Ramas y versiones de prueba

Cloudflare también publica **las demás ramas**, cada una con su propia URL. Sirve para probar, pero ten en cuenta:

- **La URL es pública:** no subas a ninguna rama algo que no pueda verse. Los buscadores no la muestran.
- **Cada compilación consume minutos** del límite gratuito: 3000 por mes.
- **Para no publicarlas:** **Settings → Build → Branch control**, y desmarcar **Enable Preview Builds**.

### Actualizaciones de Dependabot

Una vez por semana puede abrir un pull request con versiones nuevas. Si el CI está en verde, revísalo y únelo. Si actualiza una versión **mayor** (por ejemplo, de la 8 a la 9), prueba antes el sitio.

### Estadísticas de visitas

No actives **Web Analytics** sin avisar al equipo: agrega un script externo que la política de seguridad del sitio bloquea. Para usarlo hay que habilitarlo antes en `politicaSeguridad`, en `portfolio/vite.config.ts`.

### Dominio propio (opcional)

Se agrega desde la pestaña **Domains** del proyecto. El dominio tiene que estar administrado en Cloudflare.

### Dar de baja el sitio

Se elimina desde **Settings**. El código sigue en GitHub. Quita también el acceso de Cloudflare en <https://github.com/settings/installations>.

---

## Problemas frecuentes

El registro de cada compilación está en **Deployments**, al abrir la compilación.

| Lo que ves | Por qué pasa | Qué hacer |
|------------|--------------|-----------|
| No encuentra `package.json` | *Root directory* quedó vacío | Corregirlo en **Settings → Build** y volver a desplegar |
| `archivo inesperado en el build: wrangler.json` | Falta `portfolio/wrangler.jsonc` y Cloudflare modificó el proyecto por su cuenta | Restaurar ese archivo desde Git |
| El nombre no coincide con el del Worker | `name` en `wrangler.jsonc` es distinto al del panel | Usar en ambos el mismo nombre |
| `npm ci` dice que el lockfile no coincide | `package-lock.json` desactualizado | En tu PC, dentro de `portfolio/`: `npm install`, y subir el `package-lock.json` |
| **`✖ El build no pasó el control de seguridad`** | Falta una cabecera, se agregó un recurso externo, un archivo inesperado o una clave | El mensaje dice cuál. Si es una clave real, **anúlala** en su servicio: borrarla del código no alcanza |
| **Error 404 al recargar** un perfil | Falta `not_found_handling` en `wrangler.jsonc` | Restaurarlo con el valor `single-page-application` |
| Un recurso nuevo no carga y la consola dice *"Refused to load…"* | La CSP lo bloqueó | Si es necesario y confiable, sumarlo en `politicaSeguridad`, en `portfolio/vite.config.ts` |
| Aparece "Algo salió mal" | Falló un componente | **F12 → Console** muestra el error. Si es urgente, volver a la versión anterior |
| No se ven los cambios | El navegador guardó la versión previa | Recargar con **Ctrl + F5** |
| El CI falla en GitHub | Un paso falló en Linux | Pestaña **Actions**: el paso en rojo dice cuál |

---

## Glosario

| Término | Qué significa |
|---------|---------------|
| **Build** | Convierte el código en los archivos finales del sitio (carpeta `dist/`) |
| **Cabeceras HTTP** | Instrucciones que el servidor envía al navegador junto con cada página |
| **CI** | Verificaciones automáticas en cada push |
| **CSP** | *Content Security Policy*: le indica al navegador qué recursos puede cargar el sitio |
| **Root directory** | Subcarpeta del repositorio donde vive la app (`portfolio/`) |
| **SPA** | Un solo `index.html` que resuelve todas las rutas en el navegador |

## Fuentes

- [Configuración de compilaciones](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Configuración automática y cómo evitarla](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/#skipping-automatic-configuration)
- [Rutas de una SPA](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/)
- [Cabeceras HTTP](https://developers.cloudflare.com/workers/static-assets/headers/)
- [Volver a una versión anterior](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
- [Límites del plan gratuito](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)
