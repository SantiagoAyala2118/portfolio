# Graph Report - src  (2026-12-15)

## Corpus Check
- Corpus is ~8,151 words - fits in a single context window. You may not need a graph.

## Summary
- 250 nodes · 762 edges · 8 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Navegación + Desplazamiento
- Compartido + Inicio
- Inicio + Composición de la app
- Compartido + Inicio
- Navegación + Integrantes
- Integrantes
- Tema
- Proyectos + Compartido

## God Nodes (most connected - your core abstractions)
1. `unirClases()` - 22 edges
2. `TextoRevelado()` - 15 edges
3. `Integrante` - 13 edges
4. `BotonMetalico()` - 12 edges
5. `EnlaceTransicion()` - 12 edges
6. `LineaAnimada()` - 11 edges
7. `formatearIndice()` - 11 edges
8. `SeccionPortada()` - 11 edges
9. `Proyecto` - 11 edges
10. `crearTransicion()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `ProveedoresAplicacion()` --calls--> `ProveedorTema()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → modulos/tema/contexto/ProveedorTema.tsx
- `Modal()` --calls--> `useBloqueoDesplazamiento()`  [EXTRACTED]
  compartido/componentes/Modal/Modal.tsx → nucleo/desplazamiento/hooks/useDesplazamiento.ts
- `PaginaNoEncontrada()` --calls--> `BotonMetalico()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/BotonMetalico/BotonMetalico.tsx
- `PaginaNoEncontrada()` --calls--> `IconoFlecha()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/Iconos/Iconos.tsx
- `PaginaNoEncontrada()` --calls--> `TextoRevelado()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/TextoRevelado/TextoRevelado.tsx

## Import Cycles
- None detected.

## Communities (8 total, 0 thin omitted)

### Community 0 - "Navegación + Desplazamiento"
Cohesion: 0.07
Nodes (29): Aplicacion(), ProveedoresAplicacion(), curvas, GranoPelicula(), elementoRaiz, CortinaTransicion(), variantesMarca, variantesPanel (+21 more)

### Community 1 - "Compartido + Inicio"
Cohesion: 0.11
Nodes (25): crearTransicion(), BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante (+17 more)

### Community 2 - "Inicio + Composición de la app"
Cohesion: 0.12
Nodes (20): cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion(), usePrecargaEnReposo(), CintaInfinita(), PropiedadesCintaInfinita (+12 more)

### Community 3 - "Compartido + Inicio"
Cohesion: 0.12
Nodes (16): crearVariantesContenedor(), duraciones, escalonado, variantesAparecer, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesModal (+8 more)

### Community 4 - "Navegación + Integrantes"
Cohesion: 0.17
Nodes (17): IconoFlecha(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes, Encabezado(), enlacesMenu, EnlaceTransicion(), esClicSimple() (+9 more)

### Community 5 - "Integrantes"
Cohesion: 0.16
Nodes (10): ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), PropiedadesPerfilIntegrante, integrantesDatos, RepositorioIntegrantes, repositorioIntegrantes, Integrante (+2 more)

### Community 6 - "Tema"
Cohesion: 0.24
Nodes (14): ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema(), aplicarVariablesTema(), crearVariablesTema(), variablesPorRol (+6 more)

### Community 7 - "Proyectos + Compartido"
Cohesion: 0.19
Nodes (12): IconoCandado(), IconoCerrar(), propiedadesBase, PropiedadesIcono, Modal(), AvisoProyectoDeshabilitado(), PropiedadesAvisoProyecto, ListaProyectos() (+4 more)

## Knowledge Gaps
- **27 isolated node(s):** `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace`, `PropiedadesBotonMetalico` (+22 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 59 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton` to the rest of the system?**
  _27 weakly-connected nodes found - possible missing edges._
- **Should `Navegación + Desplazamiento` be split into smaller, more focused modules?**
  _Cohesion score 0.07390648567119155 - nodes in this community are weakly interconnected._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.11313131313131314 - nodes in this community are weakly interconnected._
- **Should `Inicio + Composición de la app` be split into smaller, more focused modules?**
  _Cohesion score 0.11553030303030302 - nodes in this community are weakly interconnected._
- **Should `Compartido + Inicio` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._