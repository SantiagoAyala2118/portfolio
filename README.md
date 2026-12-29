# Mate&Deploy — Portfolio del equipo

Portfolio colectivo de un equipo freelance de cuatro integrantes. Tiene una página de inicio con el equipo y los servicios, y un perfil por integrante. Al entrar a un perfil, la paleta del sitio cambia levemente al color de esa persona. La estética es plateada y metálica, con animaciones ágiles y poco ruido visual.

**Sitio:** <https://mateydeploy.com> · **Contacto:** hola@mateydeploy.com

> Falta definir algunos contenidos. Ver [`DUDAS.md`](./portfolio/DUDAS.md).

## Inicio rápido

La aplicación está en la carpeta `portfolio/`. Los comandos y las rutas de este documento parten de ahí, salvo que se indique la raíz.

```bash
cd portfolio
npm install
npm run dev        # servidor de desarrollo en http://localhost:5173
npm run build      # typecheck (tsc -b) + build de producción en dist/
npm run preview    # sirve dist/ para probar el build
npm run lint       # ESLint
npm run verificar-mayusculas   # imports que fallarían en Linux por mayúsculas
```

Requisitos: **Node 22.22 o superior**; la versión de referencia está en `portfolio/.nvmrc` (Node 24). Con nvm: `nvm install && nvm use`. El build corta con un mensaje claro si la versión no alcanza.

---

## 1. Qué hay en el sitio

| Ruta | Página | Qué muestra |
|------|--------|-------------|
| `/` | Inicio | Portada editorial, galería diagonal del equipo, cinta animada, servicios y contacto |
| `/equipo/:slug` | Perfil | Nombre, rol, datos, retrato con paralaje, proyectos y enlace al siguiente integrante |
| `*` | 404 | Mensaje de página inexistente y vuelta al inicio |

| Integrante | Slug | Tema | Acento |
|------------|------|------|--------|
| Santiago Ayala | `santiago-ayala` | `naranja` (en prueba; `grafito` sigue disponible) | `#ff8c5a` |
| Máximo Colman | `maximo-colman` | `celeste` | `#8ed1f2` |
| Ramiro Roman | `ramiro-roman` | `azul` | `#6e91ff` |
| Lucas Zigaran | `lucas-zigaran` | `morado` | `#aa8dfa` |

El tema `base` (inicio) usa la paleta de referencia: `FC946D · 100F11 · 191B20 · 2E333A · 3D434A · 60666D · 9A9DA1`.

**Proyectos:** cada integrante tiene sus tarjetas, una al lado de la otra: vista previa, título, resumen y etiquetas. Al hacer clic se abre un modal amplio con la portada del proyecto, **Problema, Solución, Arquitectura, Tecnologías** y los enlaces disponibles ("Ver sitio" y/o "Ver en GitHub"). La vista previa es un plano inclinado con las **capturas** del proyecto; si no tiene, muestra una ilustración hecha en CSS, con la misma inclinación y el color de cada integrante. Si el código no es público, un aviso lo aclara en el lugar de los botones. **PGD Evita** es de los cuatro: se define una sola vez en `proyectoEvita.ts` y abre la lista de cada perfil. Ya son reales los demás proyectos de Santiago, Ramiro y Lucas; los propios de Máximo siguen en lorem ipsum.

---

## 2. Arquitectura: monolito modular

Es una sola aplicación desplegable, organizada en **módulos por dominio**. Cada módulo expone su API pública en un `index.ts`, y los demás módulos importan solo desde ahí.

```
src/
├── app/                  Composición: enrutador, proveedores y rutas (lazy)
├── nucleo/               Infraestructura transversal, sin conocer el dominio
│   └── desplazamiento/   Scroll suave (fachada sobre Lenis)
├── compartido/           Piezas reutilizables y agnósticas del negocio
│   ├── animaciones/      Lenguaje de movimiento (curvas, duraciones, variantes)
│   ├── componentes/      Modal, BotonMetalico, TextoRevelado, Revelar, CintaInfinita…
│   ├── configuracion/    Datos institucionales del estudio
│   ├── hooks/            useMetadatosDocumento, useTeclaEscape, useDestelloPuntero
│   └── utilidades/       unirClases, formato, foco
├── modulos/
│   ├── tema/             Temas, fábrica de variables CSS y contexto
│   ├── navegacion/       Rutas, cortina de transición, encabezado, pie y layout
│   ├── integrantes/      Dominio, repositorio, galería y página de perfil
│   ├── proyectos/        Tarjetas, lista, ilustración CSS y modal de detalle
│   ├── inicio/           Secciones y contenido de la página de inicio
│   └── errores/          Página 404
├── estilos/              tokens.css (variables y @property) y base.css
├── capturas/             Capturas de los proyectos, una carpeta por proyecto
└── integrantes/          Fotos originales (PNG), convertidas a WebP al compilar
```

### Regla de dependencias

```
app  →  modulos  →  compartido  →  nucleo
```

- Una capa solo importa de las capas que están a su derecha. `nucleo` no importa nada del proyecto.
- Un módulo usa otro **solo a través de su `index.ts`**. Por ejemplo, `integrantes` importa de `../../navegacion`, nunca de un archivo interno de ese módulo.
- Las páginas se importan por ruta directa desde `app/RutasAplicacion.tsx` y no desde los barrels. Así no rompen el *code splitting*.

### Estructura interna de un módulo

| Carpeta | Contenido |
|---------|-----------|
| `dominio/` | Tipos y reglas puras, sin React |
| `datos/` | Fuentes de datos y repositorios |
| `contexto/` | `createContext` (`.ts`) y su proveedor (`.tsx`), en archivos separados |
| `hooks/` | API de consumo del módulo |
| `componentes/` | Una carpeta por componente: `Componente.tsx` y `Componente.module.css` |
| `paginas/` | Componentes contenedores conectados a la ruta |

---

## 3. Patrones de diseño aplicados

| Patrón | Dónde | Para qué |
|--------|-------|----------|
| **Repositorio** | `integrantes/datos/repositorioIntegrantes.ts` | La UI depende de la interfaz `RepositorioIntegrantes`. Pasar a una API o CMS implica cambiar una sola línea. |
| **Fábrica** | `crearVariablesTema`, `crearTransicion`, `crearVariantesContenedor`, `crearRepositorioEnMemoria`, `crearRedes` | Construye objetos consistentes sin duplicar la configuración. |
| **Proveedor (Context)** | `ProveedorTema`, `ProveedorDesplazamiento`, `ProveedorTransicion` | Comparte estado transversal sin pasar props a través de muchos niveles. |
| **Fachada** | `nucleo/desplazamiento` | Expone `irA / detener / reanudar` y oculta Lenis. |
| **Contenedor / Presentación** | `paginas/*` y `GaleriaEquipo` / `ListaProyectos` (contenedores) frente a `ColumnaIntegrante`, `TarjetaProyecto` y `PerfilIntegrante` (presentación) | Los datos y las decisiones quedan separados del render. |
| **Máquina de estados** | `ProveedorTransicion` (`inactiva → cubriendo → navegando → descubriendo`) | Hace predecible la transición de página. |
| **Layout** | `navegacion/componentes/DisenoBase.tsx` | Mantiene una estructura común en todas las páginas. |
| **Estrategia** | `IlustracionProyecto` (un renderizador por tipo de ilustración) y `RedesIntegrante` (presentación por tipo de red) | Agregar un tipo nuevo es sumar una entrada al mapa, sin tocar el componente. |
| **Polimorfismo por props** | `BotonMetalico` (`<a>` si recibe `href`, `<button>` si no) | Comparte apariencia y respeta la semántica del elemento. |
| **Observador** | `useDireccionDesplazamiento`, `useDestelloPuntero` | Escucha eventos del navegador y limita el trabajo a un cálculo por cuadro. |

## 4. SOLID en la práctica

| Principio | Cómo se aplica |
|-----------|----------------|
| **S**: responsabilidad única | Cada archivo hace una sola cosa. Por ejemplo, `Modal` solo resuelve la carcasa del diálogo (foco, Escape, scroll) y `DetalleProyecto` solo define su contenido. |
| **O**: abierto/cerrado | Para agregar un integrante o un tema se agregan **datos**, sin modificar componentes. |
| **L**: sustitución | Cualquier implementación de `RepositorioIntegrantes` puede reemplazar a la de memoria. |
| **I**: segregación de interfaces | La transición usa **dos contextos**: acciones (estables) y estado de la cortina. Los enlaces no se re-renderizan cuando cambia la fase. |
| **D**: inversión de dependencias | Los hooks y las páginas dependen de la interfaz del repositorio y de la fachada de scroll, no de Lenis ni de los datos concretos. |

## 5. Manejo del contexto

| Contexto | Valor | Quién lo consume | Re-renders |
|----------|-------|------------------|------------|
| `ContextoTema` | `idTemaActivo`, `aplicarTema` | Páginas, mediante `useTemaDePagina(id)` | Solo cuando cambia el tema |
| `ContextoDesplazamiento` | `irA`, `detener`, `reanudar` | Modal, encabezado, pie y restaurador | Nunca: el valor es estable y lee una `ref` |
| `ContextoAccionesTransicion` | `navegarA` | Enlaces y botones | Prácticamente nunca |
| `ContextoEstadoCortina` | `fase`, avisos de fin | Solo la cortina | En cada fase, sin afectar a los enlaces |

El estado local queda local. Por ejemplo, el proyecto seleccionado vive en `ListaProyectos` porque nadie más necesita saberlo.

---

## 6. Sistemas clave

### Temas por integrante

1. Cada página declara su tema con `useTemaDePagina('azul')`.
2. `ProveedorTema` escribe las variables `--tema-*` en `<html>`.
3. `estilos/tokens.css` registra esas variables con `@property` (`syntax: '<color>'`). Así **el navegador interpola el color** en 0,9 s sin trabajo de JavaScript por cuadro.
4. El brillo metálico (`--metal-gradiente`) se calcula a partir del tema activo. Por eso el "plateado" toma un matiz leve de cada integrante.
5. El naranja de la marca (o el acento de cada integrante) aparece como **luz, no como bloques**: luz ambiente fija (`FondoAmbiente`), un reflejo cálido dentro del metal, divisores que nacen en el acento y rótulos. Los resplandores siempre llegan a transparente antes de tocar un borde, así nunca se ve un corte de color.

### Transición entre páginas (misma pestaña)

`EnlaceTransicion` es un `<a href>` real. Con un clic simple, cuatro paneles metálicos (uno por integrante) cubren la pantalla, se navega con React Router y la cortina se retira **recién cuando la nueva ubicación ya existe**. Ctrl/Cmd + clic sigue abriendo una pestaña nueva.

### Movimiento

Las curvas, duraciones y variantes están centralizadas en `compartido/animaciones/configuracion.ts`, con espejo en `tokens.css`. Para que el sitio sea más rápido o más lento, se ajustan esos dos archivos. El scroll suave (Lenis) usa `lerp: 0.13`, un poco más ágil que el valor por defecto.

---

## 7. Rendimiento

| Técnica | Resultado |
|---------|-----------|
| `vite-imagetools` convierte las fotos a WebP de 1000 px al compilar | ~1,8 MB a **~25 KB** por foto. Los PNG originales no se tocan. |
| *Code splitting* del perfil y del 404, con precarga en reposo (`requestIdleCallback`) | La home carga menos y el clic al perfil responde enseguida |
| `LazyMotion` + `domAnimation` + `m.*` (modo `strict`) | Solo se incluyen las funciones de animación que se usan |
| Marquesina, hovers, rodillos y cambio de tema en **CSS puro** | Cero JavaScript por cuadro |
| Hover de la galería con capas de **tamaño fijo** (`cqw`), filtros estáticos y crossfade de `opacity` | La foto no se re-escala ni se re-rasteriza: el peor cuadro bajó de ~49 ms a ~14 ms |
| Scroll y puntero con `requestAnimationFrame` y variables CSS | Sin re-renders de React mientras se desplaza la página |
| Fuente variable self-hosted (`@fontsource-variable/outfit`) | Una sola fuente para todos los pesos, sin peticiones a terceros |

Bundle principal: ~134 KB gzip. Casi todo el peso corresponde a React DOM, React Router y Motion. El código propio pesa unos 63 KB sin minificar.

## 8. Accesibilidad

- Respeta `prefers-reduced-motion`: `MotionConfig reducedMotion="user"`, Lenis, la cortina se omite y las animaciones CSS se desactivan.
- El modal tiene `role="dialog"`, `aria-modal`, foco atrapado, cierre con Escape y devolución del foco al cerrar.
- `TextoRevelado` incluye una copia legible para lectores de pantalla y oculta las palabras animadas.
- Hay estados `:focus-visible` en todos los elementos interactivos.

---

## 9. Guías rápidas

### Agregar un integrante

1. Copiar su foto en `src/integrantes/`.
2. Si necesita un color nuevo, agregar el tema en `modulos/tema/dominio/temas.ts`, sumar su id al tipo `IdTema` y registrar las mismas variables en `tokens.css` (solo si se suma un rol nuevo).
3. Agregar su nombre, rol y descripción en `modulos/integrantes/datos/presentaciones.ts`, y el resto de sus datos en `integrantesDatos.ts`.

No hace falta tocar ningún componente. Su página para buscadores y su lugar en el `sitemap.xml` se generan solos al compilar.

### Habilitar los proyectos reales

1. Crear `modulos/proyectos/datos/proyectos<Nombre>.ts` con la lista real (ejemplo: `proyectosLucas.ts`), exportarla en el `index.ts` del módulo y sumarla en `integrantesDatos.ts` después de `proyectoEvita`. Si lo hizo todo el equipo, usar `enEquipo: true`.
2. Completar `repositorio` (GitHub) y/o `sitio` (proyecto publicado): cada botón aparece solo si existe su enlace. Si el código no es público, usar `repositorioPrivado: true` para mostrar el aviso. Cada sección de `detalle` lleva un `texto` y, si hace falta, una lista de `puntos`. Completar `detalle` con Problema, Solución, Arquitectura y Tecnologías.
3. Opcional: guardar las capturas en `src/capturas/<proyecto>/` y completar `capturas` con su `formato` (`movil`: mosaico de pantallas verticales; `web`: pantallas apaisadas 16:10, de a dos o una sola en grande) y sus `imagenes`. Se convierten a WebP al compilar. Si faltan, se muestra la ilustración según `ilustracion` (`interfaz`, `datos`, `gestion` o `iconos`).

### Cambiar textos

| Qué | Dónde |
|-----|-------|
| Nombre del estudio, dirección del sitio, correo e Instagram del equipo | `compartido/configuracion/datosEstudio.ts` |
| Logo | `modulos/navegacion/componentes/SimboloMarca/SimboloMarca.tsx` y, con los mismos trazos, `public/favicon.svg` |
| Textos de inicio | `modulos/inicio/datos/contenidoInicio.ts` |
| Rol y descripción de cada integrante | `modulos/integrantes/datos/presentaciones.ts` |

## 10. Convenciones

- Variables, funciones y archivos en **español** y **camelCase**: `navegarA`, `crearVariablesTema`, `useTemaDePagina`.
- Componentes en PascalCase, porque React lo exige: `ColumnaIntegrante`.
- Los hooks mantienen el prefijo `use`, que exige React (`useIntegrantes`).
- Clases de CSS Modules en camelCase: `estilos.columnaActiva`.
- Las utilidades globales de CSS (`texto-metalico`, `etiqueta-meta`, `contenedor`) usan kebab-case.

## 11. Despliegue y seguridad

- **[`guia_despliegue.md`](./guia_despliegue.md):** paso a paso para publicar en Cloudflare Workers desde el navegador.
- **[`analisis_seguridad.md`](./analisis_seguridad.md):** riesgos según el OWASP Top 10:2025, mitigaciones y riesgos aceptados.

| Archivo | Para qué sirve |
|---------|----------------|
| `portfolio/wrangler.jsonc` | Qué publica Cloudflare: la carpeta `dist/`, como SPA |
| `portfolio/public/_headers` | Cabeceras HTTP de seguridad. Cloudflare las lee al publicar |
| `portfolio/scripts/generarPaginas.ts` | Al compilar, crea el HTML de cada perfil con su título, descripción y vista previa, además de `sitemap.xml` y `robots.txt` |
| `portfolio/public/favicon.svg` | Ícono de la pestaña, con el símbolo del logo |
| `portfolio/public/vista-previa.jpg` | Imagen que muestran WhatsApp, LinkedIn y otros al compartir el sitio (1200 × 630) |
| `portfolio/.nvmrc` | Versión de Node en desarrollo, en el CI y en Cloudflare |
| `portfolio/scripts/verificarSeguridad.mjs` | Corre después de cada build y lo corta si no es seguro publicarlo |
| `.github/workflows/ci.yml` | En cada push y todos los lunes: lint, mayúsculas, build y auditoría de dependencias |
| `.github/dependabot.yml` | Propone actualizaciones una vez por semana |

**Protecciones incluidas:**

- **SPA:** las rutas como `/equipo/santiago-ayala` se sirven con `index.html`. Lo define `not_found_handling` en `wrangler.jsonc`.
- **CSP:** se inyecta como `<meta>` en el `index.html` durante el build (`vite.config.ts`). Parte de `default-src 'none'`: para sumar un recurso externo hay que habilitarlo ahí.
- **Cabeceras HTTP:** impiden mostrar el sitio dentro de otra web y exigen HTTPS (`public/_headers`).
- **Errores:** `LimiteErrores` (módulo `errores`) evita la pantalla en blanco si algo falla.
- **Despliegues nuevos:** si alguien tenía el sitio abierto y los archivos cambiaron, la página se recarga una vez (`app/importarConRecarga.ts`).

## 12. Grafo de módulos

El grafo de conexiones entre módulos se generó con **graphify** y está en `graphify-out/` en la raíz del repositorio.

## Checklist de verificación

- [x] `npm run lint` y `npm run verificar-mayusculas` sin errores
- [x] `npm run build` (incluye `tsc -b` en modo `strict`) sin errores
- [x] Navegación inicio → perfil → siguiente perfil → `/#equipo` probada en el navegador
- [x] Modal de proyectos: abre, atrapa el foco, bloquea el scroll de la página, scrollea por dentro y cierra con Escape
- [x] Diseño responsive probado en 1440 px y 375 px
