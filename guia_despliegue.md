# Guía de despliegue en Cloudflare Pages

Esta guía publica el portfolio en internet con **Cloudflare Pages**. Al terminar tendrás una URL pública terminada en `pages.dev`, que se actualiza sola con cada cambio en `main`.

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

1. En <https://dash.cloudflare.com>, ir a **Workers & Pages → Create application**.
2. **Al final de la pantalla**, elegir el enlace para continuar a **Pages** (*Get started* o *Continue to Pages*).
3. Elegir **Import an existing Git repository → GitHub**.
4. GitHub pide instalar la app de Cloudflare. Elegir **Only select repositories** y marcar **solo `portfolio`**.
5. Seleccionar el repositorio y hacer clic en **Begin setup**.

> ⚠️ No elijas **All repositories**: le daría acceso a todos tus repositorios, incluso a los que crees en el futuro.

> **¿La pantalla pide un *Deploy command* o menciona `wrangler`?** Estás en Workers, no en Pages. Vuelve al punto 2.

---

## Paso 4 — Configurar y publicar

1. Completar el formulario:

| Campo | Valor |
|-------|-------|
| Project name | El nombre de la URL: `nombre.pages.dev`. **No se puede cambiar después** |
| Production branch | `main` |
| Framework preset | *None* |
| Build command | `npm ci --ignore-scripts && npm run build` |
| Build output directory | `dist` |
| **Root directory** (en *advanced*) | **`portfolio`** |

2. En **Environment variables**, agregar una:

| Variable | Valor | Para qué |
|----------|-------|----------|
| `SKIP_DEPENDENCY_INSTALL` | `true` | Evita que Cloudflare instale las dependencias por su cuenta: ya lo hace el *Build command*, sin ejecutar scripts de terceros |

3. Hacer clic en **Save and Deploy** y esperar a que termine.
4. Copiar la URL pública.

> **Root directory es lo que más se olvida.** Si queda vacío, Cloudflare no encuentra la app, que vive en la subcarpeta `portfolio/`.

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

**Deployments → All deployments →** menú de tres puntos de la versión buena **→ Rollback to this deployment**. Es inmediato y no hace falta compilar. Después corrige el error con calma, en una rama.

### Ramas y versiones de prueba

Cloudflare también publica **las demás ramas**, cada una con su propia URL. Sirve para probar, pero ten en cuenta:

- **La URL es pública:** no subas a ninguna rama algo que no pueda verse. Los buscadores no la muestran.
- **Cada publicación cuenta** para el límite de 500 por mes. Para saltear una, incluye `[CF-Pages-Skip]` en el mensaje del commit.
- **Para no publicarlas:** **Settings → Build → Branch control**, y elegir **None** en las ramas de prueba.
- **Pull requests desde copias ajenas (*forks*):** Cloudflare no les genera una versión de prueba.

### Actualizaciones de Dependabot

Una vez por semana puede abrir un pull request con versiones nuevas. Si el CI está en verde, revísalo y únelo. Si actualiza una versión **mayor** (por ejemplo, de la 8 a la 9), prueba antes el sitio.

### Estadísticas de visitas

No actives **Web Analytics** sin avisar al equipo: agrega un script externo que la política de seguridad del sitio bloquea. Para usarlo hay que habilitarlo antes en `politicaSeguridad`, en `portfolio/vite.config.ts`.

### Dominio propio (opcional)

**Custom domains → Set up a custom domain**, y seguir los pasos de la pantalla.

### Dar de baja el sitio

**Settings → General → Delete project**. El código sigue en GitHub. Si había un dominio propio, borra antes su registro CNAME. Quita también el acceso en GitHub: **Settings → Applications → Installed GitHub Apps**.

---

## Problemas frecuentes

El registro de cada compilación está en **Deployments → View details → Build log**.

| Lo que ves | Por qué pasa | Qué hacer |
|------------|--------------|-----------|
| No encuentra `package.json` | *Root directory* quedó vacío | Corregirlo en **Settings → Build** y volver a desplegar |
| `npm ci` dice que el lockfile no coincide | `package-lock.json` desactualizado | En tu PC, dentro de `portfolio/`: `npm install`, y subir el `package-lock.json` |
| **`✖ El build no pasó el control de seguridad`** | Falta una cabecera, se agregó un recurso externo, un archivo inesperado o una clave | El mensaje dice cuál. Si es una clave real, **anúlala** en su servicio: borrarla del código no alcanza |
| **Error 404 al recargar** un perfil | Se agregó un `404.html` en la raíz, que desactiva las rutas de la app | Borrarlo: la página 404 del sitio ya la resuelve React |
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

- [Conectar un repositorio](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Versión de Node y variables de build](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Cabeceras HTTP](https://developers.cloudflare.com/pages/configuration/headers/)
- [Rutas de una SPA y caché](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Volver a una versión anterior](https://developers.cloudflare.com/pages/configuration/rollbacks/)
- [Límites del plan gratuito](https://developers.cloudflare.com/pages/platform/limits/)
