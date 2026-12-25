# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~12,894 words - fits in a single context window. You may not need a graph.

## Summary
- 327 nodes · 889 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Inicio
- Desplazamiento + Composición de la app
- Navegación + Integrantes
- Integrantes + Proyectos
- Compartido + Proyectos
- Navegación + Compartido
- Tema
- Proyectos
- Proyectos + Compartido
- Proyectos
- Compartido
- Proyectos
- Proyectos
- Proyectos

## God Nodes (most connected - your core abstractions)
1. `unirClases()` - 24 edges
2. `TextoRevelado()` - 15 edges
3. `Proyecto` - 15 edges
4. `Integrante` - 13 edges
5. `BotonMetalico()` - 12 edges
6. `EnlaceTransicion()` - 12 edges
7. `LineaAnimada()` - 11 edges
8. `crearTransicion()` - 10 edges
9. `EncabezadoSeccion()` - 10 edges
10. `IconoFlecha()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Aplicacion()` --calls--> `DisenoBase()`  [EXTRACTED]
  app/Aplicacion.tsx → modulos/navegacion/componentes/DisenoBase.tsx
- `ProveedoresAplicacion()` --calls--> `ProveedorTema()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → modulos/tema/contexto/ProveedorTema.tsx
- `RutasAplicacion()` --calls--> `PaginaInicio()`  [EXTRACTED]
  app/RutasAplicacion.tsx → modulos/inicio/paginas/PaginaInicio.tsx
- `PaginaNoEncontrada()` --calls--> `TextoRevelado()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/TextoRevelado/TextoRevelado.tsx
- `SeccionContacto()` --calls--> `BotonMetalico()`  [EXTRACTED]
  modulos/inicio/componentes/SeccionContacto/SeccionContacto.tsx → compartido/componentes/BotonMetalico/BotonMetalico.tsx

## Import Cycles
- None detected.

## Communities (15 total, 4 thin omitted)

### Community 0 - "Compartido + Inicio"
Cohesion: 0.08
Nodes (35): crearTransicion(), crearVariantesContenedor(), duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez (+27 more)

### Community 1 - "Desplazamiento + Composición de la app"
Cohesion: 0.08
Nodes (28): Aplicacion(), almacenamiento, importarConRecarga(), ProveedoresAplicacion(), cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada (+20 more)

### Community 2 - "Navegación + Integrantes"
Cohesion: 0.14
Nodes (23): BotonMetalico(), IconoFlecha(), useTituloDocumento(), unirClases(), PaginaNoEncontrada(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes (+15 more)

### Community 3 - "Integrantes + Proyectos"
Cohesion: 0.12
Nodes (16): ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos, ordenRedes, perfiles (+8 more)

### Community 4 - "Compartido + Proyectos"
Cohesion: 0.14
Nodes (17): PropiedadesCintaInfinita, IconoCandado(), IconoCerrar(), IconoFlechaDiagonal(), IconoGithub(), IconoInstagram(), IconoLinkedin(), propiedadesBase (+9 more)

### Community 5 - "Navegación + Compartido"
Cohesion: 0.15
Nodes (11): curvas, FondoAmbiente(), GranoPelicula(), CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase(), PiePagina() (+3 more)

### Community 6 - "Tema"
Cohesion: 0.24
Nodes (14): ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema(), aplicarVariablesTema(), crearVariablesTema(), variablesPorRol (+6 more)

### Community 9 - "Proyectos + Compartido"
Cohesion: 0.29
Nodes (7): IconoCarpeta(), PropiedadesDetalleProyecto, ListaProyectos(), PropiedadesListaProyectos, PropiedadesTarjetaProyecto, TarjetaProyecto(), Proyecto

### Community 10 - "Proyectos"
Cohesion: 0.25
Nodes (9): completarConEjemplos(), crearProyectosDeEjemplo(), loremDetalle, PlantillaProyecto, plantillas, DetalleProyecto, PuntoDetalle, SeccionDetalle (+1 more)

### Community 11 - "Compartido"
Cohesion: 0.25
Nodes (6): esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante

### Community 12 - "Proyectos"
Cohesion: 0.32
Nodes (6): armarMosaico(), contenidoPorTipo, IlustracionProyecto(), mosaicoPorFormato, PropiedadesIlustracionProyecto, CapturasProyecto

## Knowledge Gaps
- **38 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+33 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 106 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Desplazamiento + Composición de la app` to `Navegación + Integrantes`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _38 weakly-connected nodes found - possible missing edges._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Desplazamiento + Composición de la app` to `Compartido + Inicio`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `Desplazamiento + Composición de la app` be split into smaller, more focused modules?**
  _Cohesion score 0.07568027210884354 - nodes in this community are weakly interconnected._
- **Should `Navegación + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.14366998577524892 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Proyectos` be split into smaller, more focused modules?**
  _Cohesion score 0.11931818181818182 - nodes in this community are weakly interconnected._