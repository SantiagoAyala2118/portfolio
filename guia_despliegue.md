# Guía de despliegue en AWS Amplify

Esta guía lleva el portfolio de tu computadora a internet con **AWS Amplify**. Al terminar vas a tener una URL pública, por ejemplo `https://main.xxxxx.amplifyapp.com`, que se actualiza sola cada vez que se hace push a la rama conectada.

> **Tiempo estimado:** 15 a 20 minutos la primera vez.
> **No hace falta tocar código.** Todo lo técnico ya está configurado en el repositorio.

---

## Resumen en 6 pasos

1. Dejar el código en la rama `main`.
2. Crear la app en Amplify y conectarla a GitHub.
3. Identificar qué versión de Amplify te tocó (hay dos).
4. Configurar según tu caso: **Camino A** (clásico) o **Camino B** (nuevo).
5. Verificar que el sitio funcione.
6. Limpiar el archivo de configuración que no se usó.

---

## Antes de empezar

Necesitas:

- [ ] Una **cuenta de AWS** con acceso a la consola: <https://console.aws.amazon.com>
- [ ] Acceso al repositorio de GitHub `SantiagoAyala2118/portfolio`
- [ ] Revisar los precios de Amplify en tu cuenta antes de publicar: <https://aws.amazon.com/amplify/pricing/>

---

## Paso 1 — Dejar el código en `main`

Amplify publica **una rama**. Hoy el trabajo está en `feat/portfolio-equipo`, y `main` solo tiene el primer commit.

1. En GitHub, abrir el repositorio y crear un **Pull Request** de `feat/portfolio-equipo` hacia `main`.
2. Esperar a que el check **CI** termine en verde: compila el proyecto en Linux, igual que Amplify.
3. Hacer **Merge**.

> Si prefieres publicar la rama de trabajo, se puede: en el Paso 2 eliges `feat/portfolio-equipo` en lugar de `main`.

---

## Paso 2 — Crear la app en Amplify

1. Entrar a la consola de AWS y buscar **Amplify** en el buscador de arriba.
2. Hacer clic en **Create new app** o **Deploy an app** (el nombre del botón puede variar).
3. Elegir **GitHub** como origen y autorizar a AWS cuando lo pida.
4. Seleccionar el repositorio **`portfolio`** y la rama **`main`**.
5. **Detenerse en la pantalla de configuración del build** y seguir con el Paso 3.

---

## Paso 3 — ¿Qué Amplify te tocó?

AWS tiene **dos versiones** de Amplify y no siempre queda claro cuál ofrece la consola. El repositorio está preparado para las dos. Fíjate en la pantalla de configuración:

| Si la pantalla… | Te tocó… | Sigue |
|-----------------|----------|-------|
| Muestra un **YAML de build** (`version: 1`, `frontend`, `phases`…) o pregunta si la app es un **monorepo** | **Amplify clásico** | [Camino A](#camino-a--amplify-clásico) |
| Pide un **Root directory** y menciona **`amplify.jsonc`**, *install command*, *output directory* | **Nuevo Amplify** | [Camino B](#camino-b--nuevo-amplify) |

> Si no estás seguro, mira si en algún lugar aparece el texto `amplify.yml` (clásico) o `amplify.jsonc` (nuevo).

---

## Camino A — Amplify clásico

### A1. Indicar que la app está en una subcarpeta

El código del sitio vive en la carpeta **`portfolio/`**, no en la raíz del repositorio.

1. Marcar **"My app is a monorepo"** (o similar).
2. En la ruta de la app escribir: **`portfolio`**
3. Amplify debería crear sola la variable de entorno `AMPLIFY_MONOREPO_APP_ROOT = portfolio`. Si no la ves, agrégala en **Hosting → Environment variables**.

### A2. Confirmar la configuración de build

Amplify detecta el archivo **`amplify.yml`** del repositorio y lo usa en lugar de la configuración de la consola. No hay que escribir nada: solo verificar que el YAML mostrado tenga `appRoot: portfolio` y `baseDirectory: dist`.

### A3. Fijar la versión de Node

El proyecto necesita **Node 22.22 o superior**. El `amplify.yml` ya instala la versión de `portfolio/.nvmrc` (Node 24), pero conviene fijarla también en la consola:

1. Ir a **Hosting → Build settings → Build image settings** (o "Live package updates").
2. Agregar **Node.js version** con el valor **`24`**.

> ⚠️ No uses `latest`: AWS advierte que hace fallar los builds.

### A4. Desplegar

Hacer clic en **Save and deploy**. El primer build tarda unos minutos. Al terminar aparece la URL pública.

### A5. Agregar la regla para las rutas internas (obligatorio)

Sin esta regla, al recargar o compartir un enlace como `/equipo/santiago-ayala` aparece un **error 404**.

1. Ir a **Hosting → Rewrites and redirects → Manage redirects** (o "Add rewrite").
2. Agregar una regla con estos valores:

| Campo | Valor |
|-------|-------|
| Source address | `</^[^.]+$\|\.(?!(css\|gif\|ico\|jpg\|js\|png\|txt\|svg\|woff\|woff2\|ttf\|map\|json\|webp)$)([^.]+$)/>` |
| Target address | `/index.html` |
| Type | `200 (Rewrite)` |

> Copia el *Source address* tal cual, sin las barras invertidas (`\`) que aparecen antes de cada `|`: están solo porque esta guía es una tabla de Markdown. El valor completo es:
>
> ```
> </^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>
> ```

3. Guardar.

### A6. Cabeceras de seguridad

El archivo **`customHttp.yml`** del repositorio ya define las cabeceras de seguridad y de caché, y Amplify clásico las aplica solo. No hay nada que hacer.

➡️ Sigue con el [Paso 5 — Verificar](#paso-5--verificar-que-todo-funcione).

---

## Camino B — Nuevo Amplify

### B1. Indicar que la app está en una subcarpeta

En **Root directory** escribir: **`portfolio`**

### B2. Confirmar la configuración de build

El archivo **`portfolio/amplify.jsonc`** ya trae todo. Si la consola muestra campos para completar, deben quedar así:

| Campo | Valor |
|-------|-------|
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

Las rutas internas (`/equipo/...`) ya están resueltas con `"spa_fallback": "/index.html"` dentro de ese archivo, así que no hay que agregar reglas en la consola.

### B3. Versión de Node

El proyecto necesita **Node 22.22 o superior**. Si la consola ofrece elegir la versión de Node, elige **24**. Si no la ofrece, despliega igual: si la versión no alcanza, el build se detiene con este mensaje, fácil de reconocer:

```
✖ Node 20.x.x es demasiado viejo: este proyecto necesita Node >=22.22.0.
```

En ese caso, busca en la configuración de la app la opción de versión de Node o de imagen de build y elige la 24.

### B4. Desplegar

Confirmar con **Deploy** o **Save and deploy**. Al terminar aparece la URL pública.

> ℹ️ El nuevo Amplify no permite cabeceras HTTP personalizadas en sitios estáticos. La política de seguridad principal (CSP) igual está activa, porque viaja dentro del `index.html`.

---

## Paso 5 — Verificar que todo funcione

Abre la URL pública y recorre esta lista:

- [ ] La página de inicio carga, con las fotos del equipo.
- [ ] Al hacer clic en un integrante aparece la transición plateada y se abre su perfil.
- [ ] **Estando en un perfil, recargar con F5:** el perfil vuelve a cargar, **sin error 404**.
- [ ] Abrir `/una-ruta-que-no-existe`: aparece la página "Esta página no existe" del sitio, no una de AWS.
- [ ] Los proyectos abren su modal y el botón "Ver en GitHub" funciona.
- [ ] En el navegador, **F12 → Console**, no hay errores en rojo.

Si algo falla, mira [Problemas frecuentes](#problemas-frecuentes).

---

## Paso 6 — Limpieza

El repositorio tiene la configuración de **los dos** Amplify. Una vez que el sitio funciona, borra la que no usaste:

| Si usaste… | Borrar |
|------------|--------|
| **Amplify clásico** (Camino A) | `portfolio/amplify.jsonc` |
| **Nuevo Amplify** (Camino B) | `amplify.yml` y `customHttp.yml` (en la raíz) |

Desde la raíz del repositorio, por ejemplo para el **Camino A**:

```bash
git rm portfolio/amplify.jsonc
git commit -m "chore(despliegue): quitar la configuracion del nuevo Amplify"
git push
```

Para el **Camino B**:

```bash
git rm amplify.yml customHttp.yml
git commit -m "chore(despliegue): quitar la configuracion de Amplify clasico"
git push
```

Ese push dispara un nuevo despliegue, que debería salir igual de bien. Opcionalmente, también puedes borrar de esta guía la sección del camino que no usaste.

---

## Problemas frecuentes

| Lo que ves | Por qué pasa | Qué hacer |
|------------|--------------|-----------|
| El build falla con **`✖ Node … es demasiado viejo`** | Amplify usa un Node anterior al 22.22 | Fijar Node **24** (pasos A3 o B3) |
| El build falla con **`Cannot find package.json`** o no encuentra archivos | Amplify está mirando la raíz del repo y no `portfolio/` | Revisar A1 (`appRoot`) o B1 (*Root directory*) |
| El build falla en **`npm ci`** diciendo que el lockfile no coincide | `package-lock.json` desactualizado | En tu PC: `cd portfolio`, `npm install`, commit y push del `package-lock.json` |
| **Error 404 al recargar** un perfil | Falta la regla de reescritura del SPA | Camino A: paso A5. Camino B: verificar que exista `portfolio/amplify.jsonc` |
| **Pantalla en blanco** y en la consola dice *"Refused to load…"* | La política de seguridad (CSP) bloqueó un recurso nuevo, por ejemplo una fuente o un script externo | Agregar el dominio en `politicaSeguridad`, dentro de `portfolio/vite.config.ts` |
| Los cambios no aparecen después de desplegar | El navegador muestra una versión en caché | Recargar con **Ctrl + F5** |
| El check **CI** de GitHub falla | Algún paso falló en Linux | Abrir la pestaña **Actions** del repo: el paso en rojo dice cuál (lint, mayúsculas o build) |

---

## Después del primer despliegue

- **Cada push a la rama conectada** despliega una versión nueva automáticamente.
- **El CI de GitHub** (`.github/workflows/ci.yml`) verifica cada push en Linux. Si el CI está en verde, el build de Amplify casi seguro también lo estará.
- **Dominio propio (opcional):** en Amplify, **Hosting → Custom domains → Add domain**, y seguir los pasos de DNS que indica la consola.

---

## Glosario rápido

| Término | Qué significa |
|---------|---------------|
| **Build** | El proceso que convierte el código en los archivos finales del sitio (carpeta `dist/`) |
| **SPA** | *Single Page Application*: un solo `index.html` que resuelve todas las rutas en el navegador |
| **Monorepo / appRoot / Root directory** | La app no está en la raíz del repositorio sino en una subcarpeta (`portfolio/`) |
| **CSP** | *Content Security Policy*: le indica al navegador qué recursos puede cargar el sitio |
| **CI** | *Integración continua*: verificaciones automáticas en cada push |
| **`.nvmrc`** | Archivo con la versión de Node que usa el proyecto |
