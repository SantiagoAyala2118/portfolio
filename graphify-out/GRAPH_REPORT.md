# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~12,463 words - fits in a single context window. You may not need a graph.

## Summary
- 321 nodes · 881 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Inicio + Compartido
- Compartido + Proyectos
- Desplazamiento + Composición de la app
- Integrantes + Compartido
- Navegación
- Navegación + Compartido
- Compartido + Inicio
- Tema
- Proyectos
- Integrantes + Proyectos
- Proyectos
- Proyectos

## God Nodes (most connected - your core abstractions)
1. `unirClases()` - 24 edges
2. `TextoRevelado()` - 15 edges
3. `Proyecto` - 14 edges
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
- `PaginaNoEncontrada()` --calls--> `BotonMetalico()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/BotonMetalico/BotonMetalico.tsx
- `PaginaNoEncontrada()` --calls--> `IconoFlecha()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/Iconos/Iconos.tsx

## Import Cycles
- None detected.

## Communities (14 total, 3 thin omitted)

### Community 0 - "Inicio + Compartido"
Cohesion: 0.09
Nodes (29): cargarPaginaNoEncontrada(), crearTransicion(), CintaInfinita(), PropiedadesCintaInfinita, EncabezadoSeccion(), PropiedadesEncabezadoSeccion, LineaAnimada(), Revelar() (+21 more)

### Community 1 - "Compartido + Proyectos"
Cohesion: 0.09
Nodes (29): BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante, IconoCandado() (+21 more)

### Community 2 - "Desplazamiento + Composición de la app"
Cohesion: 0.10
Nodes (21): Aplicacion(), almacenamiento, importarConRecarga(), ProveedoresAplicacion(), cargarPaginaIntegrante(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion() (+13 more)

### Community 3 - "Integrantes + Compartido"
Cohesion: 0.13
Nodes (19): crearVariantesContenedor(), IconoFlecha(), ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes (+11 more)

### Community 4 - "Navegación"
Cohesion: 0.16
Nodes (18): Encabezado(), enlacesMenu, EnlaceTransicion(), esClicSimple(), PropiedadesEnlaceTransicion, Logotipo(), AccionesTransicion, ContextoAccionesTransicion (+10 more)

### Community 5 - "Navegación + Compartido"
Cohesion: 0.13
Nodes (12): curvas, FondoAmbiente(), GranoPelicula(), datosEstudio, CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase() (+4 more)

### Community 6 - "Compartido + Inicio"
Cohesion: 0.15
Nodes (12): duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesLineaAnimada, PropiedadesRevelar (+4 more)

### Community 7 - "Tema"
Cohesion: 0.24
Nodes (14): ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema(), aplicarVariablesTema(), crearVariablesTema(), variablesPorRol (+6 more)

### Community 8 - "Proyectos"
Cohesion: 0.26
Nodes (11): PropiedadesIlustracionProyecto, completarConEjemplos(), crearProyectosDeEjemplo(), loremDetalle, PlantillaProyecto, plantillas, CapturasProyecto, DetalleProyecto (+3 more)

### Community 11 - "Integrantes + Proyectos"
Cohesion: 0.18
Nodes (5): integrantesDatos, ordenRedes, perfiles, proyectosRamiro, proyectosSantiago

### Community 13 - "Proyectos"
Cohesion: 0.50
Nodes (3): PropiedadesDetalleProyecto, PropiedadesListaProyectos, Proyecto

## Knowledge Gaps
- **38 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+33 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 102 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Desplazamiento + Composición de la app` to `Inicio + Compartido`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _38 weakly-connected nodes found - possible missing edges._
- **Should `Inicio + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.09438775510204081 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Desplazamiento + Composición de la app` to `Inicio + Compartido`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `Compartido + Proyectos` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `Desplazamiento + Composición de la app` be split into smaller, more focused modules?**
  _Cohesion score 0.1006006006006006 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.1310483870967742 - nodes in this community are weakly interconnected._