# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~10,614 words - fits in a single context window. You may not need a graph.

## Summary
- 297 nodes · 850 edges · 9 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Inicio
- Proyectos + Integrantes
- Desplazamiento + Composición de la app
- Integrantes + Errores
- Navegación + Desplazamiento
- Inicio + Compartido
- Compartido + Integrantes
- Tema
- Navegación + Compartido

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
Cohesion: 0.09
Nodes (30): crearTransicion(), crearVariantesContenedor(), escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, EncabezadoSeccion() (+22 more)

### Community 1 - "Proyectos + Integrantes"
Cohesion: 0.07
Nodes (23): integrantesDatos, ordenRedes, perfiles, PropiedadesDetalleProyecto, armarMosaicoMovil(), contenidoPorTipo, IlustracionProyecto(), PropiedadesIlustracionProyecto (+15 more)

### Community 2 - "Desplazamiento + Composición de la app"
Cohesion: 0.09
Nodes (23): Aplicacion(), almacenamiento, importarConRecarga(), ProveedoresAplicacion(), cargarPaginaIntegrante(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion() (+15 more)

### Community 3 - "Integrantes + Errores"
Cohesion: 0.13
Nodes (20): cargarPaginaNoEncontrada(), IconoFlecha(), useTituloDocumento(), PaginaNoEncontrada(), ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), colorDe() (+12 more)

### Community 4 - "Navegación + Desplazamiento"
Cohesion: 0.14
Nodes (19): Encabezado(), enlacesMenu, esClicSimple(), PropiedadesEnlaceTransicion, Logotipo(), AccionesTransicion, ContextoAccionesTransicion, ContextoEstadoCortina (+11 more)

### Community 5 - "Inicio + Compartido"
Cohesion: 0.10
Nodes (19): BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante, CintaInfinita() (+11 more)

### Community 6 - "Compartido + Integrantes"
Cohesion: 0.12
Nodes (16): duraciones, IconoCerrar(), IconoGithub(), IconoInstagram(), IconoLinkedin(), propiedadesBase, PropiedadesIcono, AnchoModal (+8 more)

### Community 7 - "Tema"
Cohesion: 0.26
Nodes (12): ContextoTema, ValorContextoTema, PropiedadesProveedorTema, aplicarVariablesTema(), crearVariablesTema(), variablesPorRol, temas, IdTema (+4 more)

### Community 8 - "Navegación + Compartido"
Cohesion: 0.17
Nodes (9): curvas, FondoAmbiente(), GranoPelicula(), CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase(), RestauradorDesplazamiento() (+1 more)

## Knowledge Gaps
- **37 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+32 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 81 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Desplazamiento + Composición de la app` to `Integrantes + Errores`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _37 weakly-connected nodes found - possible missing edges._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.08959899749373433 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Desplazamiento + Composición de la app` to `Inicio + Compartido`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `Proyectos + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.07399577167019028 - nodes in this community are weakly interconnected._
- **Should `Desplazamiento + Composición de la app` be split into smaller, more focused modules?**
  _Cohesion score 0.0931174089068826 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Errores` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._