# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~9,915 words - fits in a single context window. You may not need a graph.

## Summary
- 282 nodes · 824 edges · 9 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Compartido + Inicio
- Navegación + Integrantes
- Integrantes + Compartido
- Proyectos + Compartido
- Desplazamiento + Navegación
- Composición de la app + Entrada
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
- `ProveedoresAplicacion()` --calls--> `ProveedorDesplazamiento()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → nucleo/desplazamiento/contexto/ProveedorDesplazamiento.tsx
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
Cohesion: 0.07
Nodes (41): crearTransicion(), duraciones, escalonado, variantesLinea, variantesPalabra, vistaUnaVez, BotonMetalico(), esEnlace() (+33 more)

### Community 1 - "Navegación + Integrantes"
Cohesion: 0.13
Nodes (24): cargarPaginaNoEncontrada(), IconoFlecha(), useTituloDocumento(), PaginaNoEncontrada(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes, useIntegrante() (+16 more)

### Community 2 - "Integrantes + Compartido"
Cohesion: 0.11
Nodes (17): crearVariantesContenedor(), ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), PropiedadesPerfilIntegrante, presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos (+9 more)

### Community 3 - "Proyectos + Compartido"
Cohesion: 0.13
Nodes (20): variantesAparecer, IconoCarpeta(), IconoGithub(), Modal(), DetalleProyecto(), PropiedadesDetalleProyecto, contenidoPorTipo, IlustracionProyecto() (+12 more)

### Community 4 - "Desplazamiento + Navegación"
Cohesion: 0.14
Nodes (17): FondoAmbiente(), GranoPelicula(), DisenoBase(), PiePagina(), RestauradorDesplazamiento(), AccionesDesplazamiento, ContextoDesplazamiento, DestinoDesplazamiento (+9 more)

### Community 5 - "Composición de la app + Entrada"
Cohesion: 0.13
Nodes (13): Aplicacion(), almacenamiento, importarConRecarga(), ProveedoresAplicacion(), cargarPaginaIntegrante(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion() (+5 more)

### Community 6 - "Inicio + Compartido"
Cohesion: 0.16
Nodes (11): CintaInfinita(), PropiedadesCintaInfinita, SeccionEquipo(), SeccionServicios(), contenidoContacto, contenidoEquipo, contenidoPortada, contenidoServicios (+3 more)

### Community 7 - "Tema"
Cohesion: 0.27
Nodes (11): ContextoTema, ValorContextoTema, PropiedadesProveedorTema, aplicarVariablesTema(), crearVariablesTema(), variablesPorRol, temas, IdTema (+3 more)

### Community 8 - "Navegación + Compartido"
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
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.06583850931677018 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Composición de la app + Entrada` to `Inicio + Compartido`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `Navegación + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.1282051282051282 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.11260504201680673 - nodes in this community are weakly interconnected._
- **Should `Proyectos + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.1310483870967742 - nodes in this community are weakly interconnected._