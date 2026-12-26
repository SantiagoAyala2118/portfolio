# Graph Report - src  (2026-12-26)

## Corpus Check
- Corpus is ~12,952 words - fits in a single context window. You may not need a graph.

## Summary
- 328 nodes · 894 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Inicio + Compartido
- Compartido + Proyectos
- Integrantes + Proyectos
- Composición de la app + Errores
- Compartido + Inicio
- Navegación + Compartido
- Navegación + Compartido
- Tema + Integrantes
- Desplazamiento
- Proyectos
- Proyectos + Compartido
- Proyectos
- Proyectos
- Proyectos
- Proyectos

## God Nodes (most connected - your core abstractions)
1. `unirClases()` - 24 edges
2. `TextoRevelado()` - 15 edges
3. `BotonMetalico()` - 14 edges
4. `Proyecto` - 14 edges
5. `Integrante` - 13 edges
6. `IconoFlecha()` - 12 edges
7. `EnlaceTransicion()` - 12 edges
8. `LineaAnimada()` - 11 edges
9. `crearTransicion()` - 10 edges
10. `EncabezadoSeccion()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Aplicacion()` --calls--> `DisenoBase()`  [EXTRACTED]
  app/Aplicacion.tsx → modulos/navegacion/componentes/DisenoBase.tsx
- `ProveedoresAplicacion()` --calls--> `ProveedorDesplazamiento()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → nucleo/desplazamiento/contexto/ProveedorDesplazamiento.tsx
- `RutasAplicacion()` --calls--> `PaginaInicio()`  [EXTRACTED]
  app/RutasAplicacion.tsx → modulos/inicio/paginas/PaginaInicio.tsx
- `SeccionContacto()` --calls--> `IconoFlechaDiagonal()`  [EXTRACTED]
  modulos/inicio/componentes/SeccionContacto/SeccionContacto.tsx → compartido/componentes/Iconos/Iconos.tsx
- `SeccionEquipo()` --calls--> `EncabezadoSeccion()`  [EXTRACTED]
  modulos/inicio/componentes/SeccionEquipo/SeccionEquipo.tsx → compartido/componentes/EncabezadoSeccion/EncabezadoSeccion.tsx

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "Inicio + Compartido"
Cohesion: 0.13
Nodes (28): crearTransicion(), BotonMetalico(), CintaInfinita(), IconoFlecha(), LineaAnimada(), Revelar(), TextoRevelado(), useDestelloPuntero() (+20 more)

### Community 1 - "Compartido + Proyectos"
Cohesion: 0.11
Nodes (22): esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante, PropiedadesCintaInfinita, IconoCandado() (+14 more)

### Community 2 - "Integrantes + Proyectos"
Cohesion: 0.11
Nodes (18): ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), PropiedadesPerfilIntegrante, presentacionPorRed, PropiedadesRedesIntegrante, integrantesDatos, ordenRedes (+10 more)

### Community 3 - "Composición de la app + Errores"
Cohesion: 0.09
Nodes (17): Aplicacion(), almacenamiento, importarConRecarga(), ProveedoresAplicacion(), cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada (+9 more)

### Community 4 - "Compartido + Inicio"
Cohesion: 0.12
Nodes (17): crearVariantesContenedor(), duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, EncabezadoSeccion() (+9 more)

### Community 5 - "Navegación + Compartido"
Cohesion: 0.16
Nodes (16): enlacesMenu, EnlaceTransicion(), esClicSimple(), PropiedadesEnlaceTransicion, Logotipo(), AccionesTransicion, ContextoAccionesTransicion, ContextoEstadoCortina (+8 more)

### Community 6 - "Navegación + Compartido"
Cohesion: 0.12
Nodes (13): curvas, FondoAmbiente(), GranoPelicula(), DatosEstudio, datosEstudio, CortinaTransicion(), variantesMarca, variantesPanel (+5 more)

### Community 7 - "Tema + Integrantes"
Cohesion: 0.20
Nodes (14): colorDe(), PropiedadesNavegacionIntegrantes, ContextoTema, ValorContextoTema, PropiedadesProveedorTema, aplicarVariablesTema(), crearVariablesTema(), variablesPorRol (+6 more)

### Community 8 - "Desplazamiento"
Cohesion: 0.24
Nodes (10): AccionesDesplazamiento, ContextoDesplazamiento, DestinoDesplazamiento, OpcionesDesplazamiento, configuracionLenis, desplazarNativo(), ProveedorDesplazamiento(), resolverElemento() (+2 more)

### Community 11 - "Proyectos + Compartido"
Cohesion: 0.32
Nodes (6): IconoCarpeta(), PropiedadesDetalleProyecto, PropiedadesListaProyectos, PropiedadesTarjetaProyecto, TarjetaProyecto(), Proyecto

### Community 12 - "Proyectos"
Cohesion: 0.39
Nodes (6): PropiedadesIlustracionProyecto, CapturasProyecto, DetalleProyecto, PuntoDetalle, SeccionDetalle, TipoIlustracion

### Community 15 - "Proyectos"
Cohesion: 0.40
Nodes (4): armarMosaico(), contenidoPorTipo, IlustracionProyecto(), mosaicoPorFormato

## Knowledge Gaps
- **38 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+33 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 106 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Composición de la app + Errores` to `Inicio + Compartido`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _38 weakly-connected nodes found - possible missing edges._
- **Should `Inicio + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.1289198606271777 - nodes in this community are weakly interconnected._
- **Why does `RutasAplicacion()` connect `Composición de la app + Errores` to `Inicio + Compartido`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._
- **Should `Compartido + Proyectos` be split into smaller, more focused modules?**
  _Cohesion score 0.10588235294117647 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Proyectos` be split into smaller, more focused modules?**
  _Cohesion score 0.11092436974789915 - nodes in this community are weakly interconnected._
- **Should `Composición de la app + Errores` be split into smaller, more focused modules?**
  _Cohesion score 0.09462365591397849 - nodes in this community are weakly interconnected._