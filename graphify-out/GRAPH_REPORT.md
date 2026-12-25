# Graph Report - src  (2026-12-25)

## Corpus Check
- Corpus is ~11,464 words - fits in a single context window. You may not need a graph.

## Summary
- 307 nodes · 863 edges · 8 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Navegación + Desplazamiento
- Proyectos + Integrantes
- Compartido + Errores
- Integrantes + Compartido
- Inicio + Composición de la app
- Tema
- Navegación + Desplazamiento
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
- `ProveedoresAplicacion()` --calls--> `ProveedorTema()`  [EXTRACTED]
  app/ProveedoresAplicacion.tsx → modulos/tema/contexto/ProveedorTema.tsx
- `Modal()` --calls--> `useBloqueoDesplazamiento()`  [EXTRACTED]
  compartido/componentes/Modal/Modal.tsx → nucleo/desplazamiento/hooks/useDesplazamiento.ts
- `PaginaNoEncontrada()` --calls--> `IconoFlecha()`  [EXTRACTED]
  modulos/errores/paginas/PaginaNoEncontrada.tsx → compartido/componentes/Iconos/Iconos.tsx
- `SeccionPortada()` --calls--> `crearTransicion()`  [EXTRACTED]
  modulos/inicio/componentes/SeccionPortada/SeccionPortada.tsx → compartido/animaciones/configuracion.ts
- `SeccionPortada()` --calls--> `TextoRevelado()`  [EXTRACTED]
  modulos/inicio/componentes/SeccionPortada/SeccionPortada.tsx → compartido/componentes/TextoRevelado/TextoRevelado.tsx

## Import Cycles
- None detected.

## Communities (8 total, 0 thin omitted)

### Community 0 - "Navegación + Desplazamiento"
Cohesion: 0.07
Nodes (31): Aplicacion(), ProveedoresAplicacion(), curvas, FondoAmbiente(), GranoPelicula(), elementoRaiz, CortinaTransicion(), variantesMarca (+23 more)

### Community 1 - "Proyectos + Integrantes"
Cohesion: 0.06
Nodes (26): variantesAparecer, IconoCarpeta(), ordenRedes, perfiles, PropiedadesDetalleProyecto, armarMosaico(), contenidoPorTipo, IlustracionProyecto() (+18 more)

### Community 2 - "Compartido + Errores"
Cohesion: 0.09
Nodes (32): BotonMetalico(), esEnlace(), PropiedadesBotonMetalico, PropiedadesComoBoton, PropiedadesComoEnlace, PropiedadesComunes, Variante, IconoCandado() (+24 more)

### Community 3 - "Integrantes + Compartido"
Cohesion: 0.10
Nodes (24): crearTransicion(), IconoFlecha(), ColumnaIntegrante(), PropiedadesColumnaIntegrante, GaleriaEquipo(), colorDe(), NavegacionIntegrantes(), PropiedadesNavegacionIntegrantes (+16 more)

### Community 4 - "Inicio + Composición de la app"
Cohesion: 0.09
Nodes (25): almacenamiento, importarConRecarga(), cargarPaginaIntegrante(), cargarPaginaNoEncontrada(), PaginaIntegrante, PaginaNoEncontrada, RutasAplicacion(), usePrecargaEnReposo() (+17 more)

### Community 5 - "Tema"
Cohesion: 0.23
Nodes (15): ContextoTema, ValorContextoTema, actualizarColorNavegador(), PropiedadesProveedorTema, ProveedorTema(), aplicarVariablesTema(), crearVariablesTema(), variablesPorRol (+7 more)

### Community 6 - "Navegación + Desplazamiento"
Cohesion: 0.23
Nodes (13): Encabezado(), enlacesMenu, EnlaceTransicion(), esClicSimple(), PropiedadesEnlaceTransicion, Logotipo(), useIrASeccion(), useNavegacionConTransicion() (+5 more)

### Community 7 - "Compartido"
Cohesion: 0.24
Nodes (7): duraciones, escalonado, variantesLinea, variantesPalabra, vistaUnaVez, PropiedadesLineaAnimada, PropiedadesRevelar

## Knowledge Gaps
- **38 isolated node(s):** `almacenamiento`, `Variante`, `PropiedadesComunes`, `PropiedadesComoBoton`, `PropiedadesComoEnlace` (+33 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 90 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cargarPaginaIntegrante()` connect `Inicio + Composición de la app` to `Integrantes + Compartido`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `almacenamiento`, `Variante`, `PropiedadesComunes` to the rest of the system?**
  _38 weakly-connected nodes found - possible missing edges._
- **Should `Navegación + Desplazamiento` be split into smaller, more focused modules?**
  _Cohesion score 0.06604324956165984 - nodes in this community are weakly interconnected._
- **Should `Proyectos + Integrantes` be split into smaller, more focused modules?**
  _Cohesion score 0.056107539450613676 - nodes in this community are weakly interconnected._
- **Should `Compartido + Errores` be split into smaller, more focused modules?**
  _Cohesion score 0.08974358974358974 - nodes in this community are weakly interconnected._
- **Should `Integrantes + Compartido` be split into smaller, more focused modules?**
  _Cohesion score 0.10336817653890824 - nodes in this community are weakly interconnected._
- **Should `Inicio + Composición de la app` be split into smaller, more focused modules?**
  _Cohesion score 0.08717948717948718 - nodes in this community are weakly interconnected._