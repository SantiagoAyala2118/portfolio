# Graph Report - src  (2026-12-20)

## Corpus Check
- Corpus is ~9,597 words - fits in a single context window. You may not need a graph.

## Summary
- 280 nodes · 816 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Desplazamiento
- Navegación + Integrantes
- Integrantes + Compartido
- Proyectos + Compartido
- Compartido + Integrantes
- Inicio + Compartido
- Tema + Composición de la app
- Composición de la app + Entrada
- Desplazamiento + Navegación
- Navegación + Compartido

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
- `PaginaNoEncontrada()` --calls--> `BotonMetalico()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/BotonMetalico/BotonMetalico.tsx
- `PaginaNoEncontrada()` --calls--> `TextoRevelado()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/TextoRevelado/TextoRevelado.tsx
- `PaginaNoEncontrada()` --calls--> `unirClases()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/utilidades/clases.ts

## Import Cycles
- None detected.

## Communities (10 total, 0 thin omitted)

### Community 0 - "Compartido + Desplazamiento"
Cohesion: 0.08
Nodes (27): duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesEncabezadoSeccion, FondoAmbiente() (+19 more)

### Community 1 - "Navegación + Integrantes"
Cohesion: 0.13
Nodes (23): cargarPaginaNoEncontrada(), crearTransicion(), IconoFlecha(), useTituloDocumento(), PaginaNoEncontrada(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes (+15 more)

### Community 2 - "Integrantes + Compartido"
Cohesion: 0.12
Nodes (16): crearVariantesContenedor(), ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos, ordenRedes (+8 more)

### Community 3 - "Proyectos + Compartido"
Cohesion: 0.14
Nodes (18): IconoCarpeta(), IconoGithub(), DetalleProyecto(), PropiedadesDetalleProyecto, contenidoPorTipo, IlustracionProyecto(), PropiedadesIlustracionProyecto, ListaProyectos() (+10 more)

### Community 4 - "Compartido + Integrantes"
Cohesion: 0.14
Nodes (17): BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante, IconoFlechaDiagonal() (+9 more)

### Community 5 - "Inicio + Compartido"
Cohesion: 0.14
Nodes (14): CintaInfinita(), PropiedadesCintaInfinita, EncabezadoSeccion(), useDestelloPuntero(), SeccionEquipo(), SeccionPortada(), SeccionServicios(), contenidoContacto (+6 more)

### Community 6 - "Tema + Composición de la app"
Cohesion: 0.20
Nodes (16): ProveedoresAplicacion(), ProveedorTransicion(), ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema(), aplicarVariablesTema() (+8 more)

### Community 7 - "Composición de la app + Entrada"
Cohesion: 0.15
Nodes (10): Aplicacion(), almacenamiento, importarConRecarga(), cargarPaginaIntegrante(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion(), usePrecargaEnReposo() (+2 more)

### Community 8 - "Desplazamiento + Navegación"
Cohesion: 0.21
Nodes (12): RestauradorDesplazamiento(), AccionesDesplazamiento, ContextoDesplazamiento, DestinoDesplazamiento, OpcionesDesplazamiento, configuracionLenis, desplazarNativo(), ProveedorDesplazamiento() (+4 more)

### Community 9 - "Navegación + Compartido"
Cohesion: 0.18
Nodes (11): curvas, CortinaTransicion(), variantesMarca, variantesPanel, AccionesTransicion, ContextoAccionesTransicion, ContextoEstadoCortina, EstadoCortina (+3 more)

## Knowledge Gaps
- **35 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 71 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Composición de la app + Entrada` to `Navegación + Integrantes`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Compartido + Desplazamiento` be split into smaller, more focused modules?**
  _Cohesion score 0.07568027210884354 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Composición de la app + Entrada` to `Inicio + Compartido`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `Navegación + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.13229018492176386 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Should `Proyectos + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.14482758620689656 - nodes in this community are weakly interconnected._