# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~10,093 words - fits in a single context window. You may not need a graph.

## Summary
- 288 nodes · 834 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Integrantes
- Desplazamiento + Navegación
- Proyectos + Compartido
- Integrantes + Compartido
- Navegación + Integrantes
- Composición de la app + Errores
- Compartido + Proyectos
- Inicio + Compartido
- Tema
- Navegación + Compartido

## God Nodes (most connected - your core abstractions)
1. `unirClases()` - 24 edges
2. `TextoRevelado()` - 15 edges
3. `Integrante` - 13 edges
4. `BotonMetalico()` - 12 edges
5. `EnlaceTransicion()` - 12 edges
6. `Proyecto` - 12 edges
7. `LineaAnimada()` - 11 edges
8. `crearTransicion()` - 10 edges
9. `EncabezadoSeccion()` - 10 edges
10. `IconoFlecha()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Aplicacion()` --calls--> `DisenoBase()`  [EXTRACTED]
  app/Aplicacion.tsx → modulos/navegacion/componentes/DisenoBase.tsx
- `ProveedoresAplicacion()` --calls--> `ProveedorTema()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → modulos/tema/contexto/ProveedorTema.tsx
- `PaginaNoEncontrada()` --calls--> `BotonMetalico()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/BotonMetalico/BotonMetalico.tsx
- `PaginaNoEncontrada()` --calls--> `IconoFlecha()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/Iconos/Iconos.tsx
- `PaginaNoEncontrada()` --calls--> `TextoRevelado()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/TextoRevelado/TextoRevelado.tsx

## Import Cycles
- None detected.

## Communities (10 total, 0 thin omitted)

### Community 0 - "Compartido + Integrantes"
Cohesion: 0.08
Nodes (33): crearTransicion(), duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesEncabezadoSeccion (+25 more)

### Community 1 - "Desplazamiento + Navegación"
Cohesion: 0.10
Nodes (19): Aplicacion(), ProveedoresAplicacion(), elementoRaiz, AccionesTransicion, ContextoAccionesTransicion, ContextoEstadoCortina, EstadoCortina, FaseTransicion (+11 more)

### Community 2 - "Proyectos + Compartido"
Cohesion: 0.12
Nodes (17): IconoCarpeta(), armarMosaicoMovil(), contenidoPorTipo, IlustracionProyecto(), PropiedadesIlustracionProyecto, PropiedadesListaProyectos, PropiedadesTarjetaProyecto, TarjetaProyecto() (+9 more)

### Community 3 - "Integrantes + Compartido"
Cohesion: 0.12
Nodes (17): crearVariantesContenedor(), IconoInstagram(), ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos (+9 more)

### Community 4 - "Navegación + Integrantes"
Cohesion: 0.16
Nodes (17): IconoFlecha(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes, Encabezado(), enlacesMenu, EnlaceTransicion(), esClicSimple() (+9 more)

### Community 5 - "Composición de la app + Errores"
Cohesion: 0.18
Nodes (15): almacenamiento, importarConRecarga(), cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion(), usePrecargaEnReposo() (+7 more)

### Community 6 - "Compartido + Proyectos"
Cohesion: 0.13
Nodes (15): BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante, IconoFlechaDiagonal() (+7 more)

### Community 7 - "Inicio + Compartido"
Cohesion: 0.15
Nodes (11): CintaInfinita(), PropiedadesCintaInfinita, EncabezadoSeccion(), SeccionEquipo(), SeccionServicios(), contenidoContacto, contenidoEquipo, contenidoPortada (+3 more)

### Community 8 - "Tema"
Cohesion: 0.24
Nodes (14): ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema(), aplicarVariablesTema(), crearVariablesTema(), variablesPorRol (+6 more)

### Community 9 - "Navegación + Compartido"
Cohesion: 0.17
Nodes (9): curvas, FondoAmbiente(), GranoPelicula(), CortinaTransicion(), variantesMarca, variantesPanel, DisenoBase(), RestauradorDesplazamiento() (+1 more)

## Knowledge Gaps
- **35 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 75 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Compartido + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.08376623376623377 - nodes in this community are weakly interconnected._
- **Should `Desplazamiento + Navegación` be split into smaller, more focused modules?**
  _Cohesion score 0.09747899159663866 - nodes in this community are weakly interconnected._
- **Should `Proyectos + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.12298387096774194 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.11895161290322581 - nodes in this community are weakly interconnected._
- **Should `Compartido + Proyectos` be split into smaller, more focused modules?**
  _Cohesion score 0.12554112554112554 - nodes in this community are weakly interconnected._