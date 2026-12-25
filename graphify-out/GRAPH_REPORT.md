# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~11,580 words - fits in a single context window. You may not need a graph.

## Summary
- 308 nodes · 864 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Inicio
- Proyectos
- Navegación + Compartido
- Navegación + Integrantes
- Integrantes + Proyectos
- Compartido + Proyectos
- Tema + Composición de la app
- Desplazamiento + Entrada
- Composición de la app + Compartido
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
- `ProveedoresAplicacion()` --calls--> `ProveedorDesplazamiento()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → nucleo/desplazamiento/contexto/ProveedorDesplazamiento.tsx
- `Modal()` --calls--> `useBloqueoDesplazamiento()`  [EXTRACTED]
  compartido/componentes/Modal/Modal.tsx → nucleo/desplazamiento/hooks/useDesplazamiento.ts
- `PaginaNoEncontrada()` --calls--> `TextoRevelado()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/TextoRevelado/TextoRevelado.tsx
- `PaginaNoEncontrada()` --calls--> `unirClases()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/utilidades/clases.ts

## Import Cycles
- None detected.

## Communities (10 total, 0 thin omitted)

### Community 0 - "Compartido + Inicio"
Cohesion: 0.08
Nodes (33): crearTransicion(), crearVariantesContenedor(), duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez (+25 more)

### Community 1 - "Proyectos"
Cohesion: 0.07
Nodes (19): PropiedadesDetalleProyecto, armarMosaico(), contenidoPorTipo, mosaicoPorFormato, PropiedadesIlustracionProyecto, PropiedadesListaProyectos, PropiedadesTarjetaProyecto, completarConEjemplos() (+11 more)

### Community 2 - "Navegación + Compartido"
Cohesion: 0.09
Nodes (20): curvas, FondoAmbiente(), GranoPelicula(), datosEstudio, CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase() (+12 more)

### Community 3 - "Navegación + Integrantes"
Cohesion: 0.14
Nodes (21): BotonMetalico(), IconoFlecha(), useTituloDocumento(), PaginaNoEncontrada(), colorDe(), NavegacionIntegrantes(), PaginaIntegrante(), Encabezado() (+13 more)

### Community 4 - "Integrantes + Proyectos"
Cohesion: 0.11
Nodes (19): ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), PropiedadesNavegacionIntegrantes, PropiedadesPerfilIntegrante, presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos (+11 more)

### Community 5 - "Compartido + Proyectos"
Cohesion: 0.15
Nodes (18): IconoCandado(), IconoCarpeta(), IconoCerrar(), IconoFlechaDiagonal(), IconoGithub(), IconoInstagram(), IconoLinkedin(), propiedadesBase (+10 more)

### Community 6 - "Tema + Composición de la app"
Cohesion: 0.18
Nodes (17): Aplicacion(), ProveedoresAplicacion(), ProveedorTransicion(), ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema() (+9 more)

### Community 7 - "Desplazamiento + Entrada"
Cohesion: 0.17
Nodes (9): elementoRaiz, AccionesDesplazamiento, ContextoDesplazamiento, DestinoDesplazamiento, OpcionesDesplazamiento, configuracionLenis, desplazarNativo(), ProveedorDesplazamiento() (+1 more)

### Community 8 - "Composición de la app + Compartido"
Cohesion: 0.19
Nodes (11): almacenamiento, importarConRecarga(), cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion(), usePrecargaEnReposo() (+3 more)

### Community 9 - "Compartido"
Cohesion: 0.25
Nodes (6): esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante

## Knowledge Gaps
- **38 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+33 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 91 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Composición de la app + Compartido` to `Navegación + Integrantes`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _38 weakly-connected nodes found - possible missing edges._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.08215488215488216 - nodes in this community are weakly interconnected._
- **Should `Proyectos` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Should `Navegación + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.09102564102564102 - nodes in this community are weakly interconnected._
- **Should `Navegación + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.14264264264264265 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Proyectos` be split into smaller, more focused modules?**
  _Cohesion score 0.10634920634920635 - nodes in this community are weakly interconnected._