# Uniformes eFootball - snapshot 6.2.0

- Version congelada: 6.2.0
- Fecha de congelacion (UTC): 2026-12-18T05:38:40.724150Z
- Commit base: 4457652b8ec57cfa444812c4e1fd21c592e09783
- Fuente: catalogo_uniformes.js (CATALOG_VERSION 6.2.0)

## Alcance
- Equipos: 911
- Uniformes en catalogo: 3139
- Kit IDs unicos: 2738
- Estados en catalogo: {"sin_cambios": 2821, "actualizado": 311, "nuevo": 7}
- Entradas en historial: 231

## Snapshot archivado para transicion 6.2.0 -> 6.2.1
- PNGs archivados (version anterior de kits impactados): 282
- Bytes archivados: 30500518
- Kits cambiados en catalogo (r_ll cambio en 6.2.1): 282
- Kits retirados en catalogo: 0
- Kits nuevos detectados (no en catalogo 6.2.0): u1255_p3, u5082_p5
- Faltantes: 0

## Contenido
- `catalogo_uniformes.json`: snapshot del CATALOG (6.2.0) completo.
- `manifiesto.json`: metadata, conteos, hashes SHA-256 de PNGs archivados.
- `png/`: PNGs front (`ruta` de catalogo) de los kits impactados, conservando ruta relativa original.

Nota: el diff 6.2.0->6.2.1 detecto cambios en texturas rear (`r_ll`) para kits ya existentes en catalogo; el catalogo referencia la imagen front por `ruta`. Este snapshot congela esa imagen front de 6.2.0 para historial.
