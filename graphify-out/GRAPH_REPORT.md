# Graph Report - src  (2026-12-20)

## Corpus Check
- Corpus is ~9,336 words - fits in a single context window. You may not need a graph.

## Summary
- 277 nodes · 812 edges · 9 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Inicio
- Tema + Integrantes
- Composición de la app + Desplazamiento
- Integrantes + Compartido
- Navegación + Compartido
- Navegación
- Compartido + Integrantes
- Proyectos + Compartido
- Compartido

## God Nodes (most connected - your core abstractions)
1. `unirClases()` - 24 edges
2. `TextoRevelado()` - 15 edges
3. `Integrante` - 13 edges
4. `BotonMetalico()` - 12 edges
5. `EnlaceTransicion()` - 12 edges
6. `LineaAnimada()` - 11 edges
7. `Proyecto` - 11 edges
8. `crearTransicion()` - 10 edges
9. `EncabezadoSeccion()` - 10 edges
10. `IconoFlecha()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Aplicacion()` --calls--> `DisenoBase()`  [EXTRACTED]
  app/Aplicacion.tsx → modulos/navegacion/componentes/DisenoBase.tsx
- `RutasAplicacion()` --calls--> `PaginaInicio()`  [EXTRACTED]
  app/RutasAplicacion.tsx → modulos/inicio/paginas/PaginaInicio.tsx
- `Modal()` --calls--> `useBloqueoDesplazamiento()`  [EXTRACTED]
  compartido/componentes/Modal/Modal.tsx → nucleo/desplazamiento/hooks/useDesplazamiento.ts
- `PaginaNoEncontrada()` --calls--> `BotonMetalico()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/BotonMetalico/BotonMetalico.tsx
- `PaginaNoEncontrada()` --calls--> `TextoRevelado()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/TextoRevelado/TextoRevelado.tsx

## Import Cycles
- None detected.

## Communities (9 total, 0 thin omitted)

### Community 0 - "Compartido + Inicio"
Cohesion: 0.10
Nodes (28): BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante, CintaInfinita() (+20 more)

### Community 1 - "Tema + Integrantes"
Cohesion: 0.14
Nodes (21): IconoFlecha(), useTituloDocumento(), PaginaNoEncontrada(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes, useIntegrante(), PaginaIntegrante() (+13 more)

### Community 2 - "Composición de la app + Desplazamiento"
Cohesion: 0.10
Nodes (20): Aplicacion(), ProveedoresAplicacion(), cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion(), usePrecargaEnReposo() (+12 more)

### Community 3 - "Integrantes + Compartido"
Cohesion: 0.12
Nodes (17): crearTransicion(), IconoLinkedin(), Revelar(), PerfilIntegrante(), PropiedadesPerfilIntegrante, presentacionPorRed, PropiedadesRedesIntegrante, RedesIntegrante() (+9 more)

### Community 4 - "Navegación + Compartido"
Cohesion: 0.11
Nodes (16): curvas, FondoAmbiente(), GranoPelicula(), datosEstudio, CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase() (+8 more)

### Community 5 - "Navegación"
Cohesion: 0.16
Nodes (17): enlacesMenu, EnlaceTransicion(), esClicSimple(), PropiedadesEnlaceTransicion, Logotipo(), AccionesTransicion, ContextoAccionesTransicion, ContextoEstadoCortina (+9 more)

### Community 6 - "Compartido + Integrantes"
Cohesion: 0.12
Nodes (16): crearVariantesContenedor(), duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesRevelar (+8 more)

### Community 7 - "Proyectos + Compartido"
Cohesion: 0.16
Nodes (17): IconoCarpeta(), DetalleProyecto(), PropiedadesDetalleProyecto, contenidoPorTipo, IlustracionProyecto(), PropiedadesIlustracionProyecto, ListaProyectos(), PropiedadesListaProyectos (+9 more)

### Community 8 - "Compartido"
Cohesion: 0.19
Nodes (10): IconoCerrar(), IconoGithub(), IconoInstagram(), propiedadesBase, PropiedadesIcono, AnchoModal, Modal(), PropiedadesModal (+2 more)

## Knowledge Gaps
- **34 isolated node(s):** `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace`, `PropiedadesBotonMetalico` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 70 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Composición de la app + Desplazamiento` to `Tema + Integrantes`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.09528214616096208 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Composición de la app + Desplazamiento` to `Compartido + Inicio`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `Tema + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.13781512605042018 - nodes in this community are weakly interconnected._
- **Should `Composición de la app + Desplazamiento` be split into smaller, more focused modules?**
  _Cohesion score 0.10483870967741936 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.11895161290322581 - nodes in this community are weakly interconnected._