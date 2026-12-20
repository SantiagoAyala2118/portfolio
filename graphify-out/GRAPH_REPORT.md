# Graph Report - src  (2026-12-20)

## Corpus Check
- Corpus is ~9,174 words - fits in a single context window. You may not need a graph.

## Summary
- 274 nodes · 806 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido
- Navegación + Desplazamiento
- Integrantes + Compartido
- Compartido + Inicio
- Proyectos + Compartido
- Tema + Integrantes
- Composición de la app + Integrantes
- Inicio + Compartido
- Navegación + Composición de la app
- Desplazamiento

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
- `ProveedoresAplicacion()` --calls--> `ProveedorDesplazamiento()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → nucleo/desplazamiento/contexto/ProveedorDesplazamiento.tsx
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

## Communities (10 total, 0 thin omitted)

### Community 0 - "Compartido"
Cohesion: 0.08
Nodes (24): duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesEncabezadoSeccion, GranoPelicula() (+16 more)

### Community 1 - "Navegación + Desplazamiento"
Cohesion: 0.12
Nodes (23): Encabezado(), enlacesMenu, EnlaceTransicion(), esClicSimple(), PropiedadesEnlaceTransicion, Logotipo(), RestauradorDesplazamiento(), AccionesTransicion (+15 more)

### Community 2 - "Integrantes + Compartido"
Cohesion: 0.12
Nodes (16): crearVariantesContenedor(), ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos, ordenRedes (+8 more)

### Community 3 - "Compartido + Inicio"
Cohesion: 0.12
Nodes (21): crearTransicion(), BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante (+13 more)

### Community 4 - "Proyectos + Compartido"
Cohesion: 0.14
Nodes (19): IconoCarpeta(), IconoGithub(), Modal(), DetalleProyecto(), PropiedadesDetalleProyecto, contenidoPorTipo, IlustracionProyecto(), PropiedadesIlustracionProyecto (+11 more)

### Community 5 - "Tema + Integrantes"
Cohesion: 0.16
Nodes (18): ProveedoresAplicacion(), colorDe(), PropiedadesNavegacionIntegrantes, ProveedorTransicion(), ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema (+10 more)

### Community 6 - "Composición de la app + Integrantes"
Cohesion: 0.22
Nodes (13): cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion(), usePrecargaEnReposo(), IconoFlecha(), useTituloDocumento() (+5 more)

### Community 7 - "Inicio + Compartido"
Cohesion: 0.18
Nodes (11): CintaInfinita(), PropiedadesCintaInfinita, EncabezadoSeccion(), SeccionEquipo(), SeccionServicios(), contenidoEquipo, contenidoPortada, contenidoServicios (+3 more)

### Community 8 - "Navegación + Composición de la app"
Cohesion: 0.14
Nodes (8): Aplicacion(), curvas, elementoRaiz, CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase(), useEstadoCortina()

### Community 9 - "Desplazamiento"
Cohesion: 0.36
Nodes (8): AccionesDesplazamiento, ContextoDesplazamiento, DestinoDesplazamiento, OpcionesDesplazamiento, configuracionLenis, desplazarNativo(), ProveedorDesplazamiento(), resolverElemento()

## Knowledge Gaps
- **34 isolated node(s):** `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace`, `PropiedadesBotonMetalico` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 69 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RutasAplicacion()` connect `Composición de la app + Integrantes` to `Inicio + Compartido`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **What connects `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.08383838383838384 - nodes in this community are weakly interconnected._
- **Should `Navegación + Desplazamiento` be split into smaller, more focused modules?**
  _Cohesion score 0.11846689895470383 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.12258064516129032 - nodes in this community are weakly interconnected._
- **Should `Proyectos + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.14482758620689656 - nodes in this community are weakly interconnected._