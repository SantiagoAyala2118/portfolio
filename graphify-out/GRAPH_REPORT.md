# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~11,017 words - fits in a single context window. You may not need a graph.

## Summary
- 302 nodes · 855 edges · 9 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Inicio
- Proyectos + Compartido
- Desplazamiento + Composición de la app
- Navegación + Integrantes
- Integrantes
- Tema
- Inicio + Compartido
- Navegación + Compartido
- Compartido

## God Nodes (most connected - your core abstractions)
1. `unirClases()` - 24 edges
2. `TextoRevelado()` - 15 edges
3. `Integrante` - 13 edges
4. `Proyecto` - 13 edges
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
- `Modal()` --calls--> `useBloqueoDesplazamiento()`  [EXTRACTED]
  compartido/componentes/Modal/Modal.tsx → nucleo/desplazamiento/hooks/useDesplazamiento.ts
- `PaginaNoEncontrada()` --calls--> `BotonMetalico()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/BotonMetalico/BotonMetalico.tsx

## Import Cycles
- None detected.

## Communities (9 total, 0 thin omitted)

### Community 0 - "Compartido + Inicio"
Cohesion: 0.08
Nodes (34): crearTransicion(), duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesEncabezadoSeccion (+26 more)

### Community 1 - "Proyectos + Compartido"
Cohesion: 0.07
Nodes (28): crearVariantesContenedor(), IconoCarpeta(), IconoFlechaDiagonal(), IconoGithub(), DetalleProyecto(), PropiedadesDetalleProyecto, armarMosaico(), contenidoPorTipo (+20 more)

### Community 2 - "Desplazamiento + Composición de la app"
Cohesion: 0.08
Nodes (29): Aplicacion(), almacenamiento, importarConRecarga(), ProveedoresAplicacion(), cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada (+21 more)

### Community 3 - "Navegación + Integrantes"
Cohesion: 0.15
Nodes (20): IconoFlecha(), useTituloDocumento(), PaginaNoEncontrada(), colorDe(), NavegacionIntegrantes(), PaginaIntegrante(), Encabezado(), enlacesMenu (+12 more)

### Community 4 - "Integrantes"
Cohesion: 0.11
Nodes (18): ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), PropiedadesNavegacionIntegrantes, PropiedadesPerfilIntegrante, presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos (+10 more)

### Community 5 - "Tema"
Cohesion: 0.24
Nodes (14): ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema(), aplicarVariablesTema(), crearVariablesTema(), variablesPorRol (+6 more)

### Community 6 - "Inicio + Compartido"
Cohesion: 0.17
Nodes (12): CintaInfinita(), PropiedadesCintaInfinita, EncabezadoSeccion(), SeccionEquipo(), SeccionServicios(), contenidoContacto, contenidoEquipo, contenidoPortada (+4 more)

### Community 7 - "Navegación + Compartido"
Cohesion: 0.17
Nodes (10): curvas, FondoAmbiente(), GranoPelicula(), CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase(), PiePagina() (+2 more)

### Community 8 - "Compartido"
Cohesion: 0.25
Nodes (7): BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante

## Knowledge Gaps
- **38 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+33 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 86 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Desplazamiento + Composición de la app` to `Navegación + Integrantes`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _38 weakly-connected nodes found - possible missing edges._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.07985193019566367 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Desplazamiento + Composición de la app` to `Inicio + Compartido`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `Proyectos + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.07184325108853411 - nodes in this community are weakly interconnected._
- **Should `Desplazamiento + Composición de la app` be split into smaller, more focused modules?**
  _Cohesion score 0.07755102040816327 - nodes in this community are weakly interconnected._
- **Should `Navegación + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.1495798319327731 - nodes in this community are weakly interconnected._