# Congelamiento de la versión 6.0.1

Esta carpeta conserva la base del catálogo de uniformes antes de actualizar a la versión 6.2.0.

## Contenido

- `catalogo_uniformes.json`: snapshot completo del catálogo 6.0.1.
- `manifiesto.json`: manifiesto verificable con rutas, tamaños y hashes SHA-256 de las imágenes asociadas a cada uniforme.
- `png/`: imágenes 6.0.1 de los 237 uniformes retirados y de los 311 uniformes actualizados (su versión anterior). Se usan en la sección Historial del catálogo 6.2.0.

## Datos del congelamiento

- Versión: `6.0.1`
- Fecha UTC: `2026-12-03T03:51:18Z`
- Commit base: `a243a830019dbc6d1b10c064cd4557ebcdf8f875`
- Equipos: `984`
- Uniformes: `3.369`
- `kit_id` únicos: `2.968`
- Archivos comprobados: `16.845`
- Archivos únicos: `15.642`
- Archivos faltantes: `0`

## Uso previsto

1. Comparar la 6.2.0 contra este manifiesto para detectar uniformes nuevos, modificados y eliminados.
2. Antes de reemplazar cualquier imagen de la 6.0.1 durante el proceso de 6.2.0, copiar el archivo original a esta carpeta o a su archivo histórico correspondiente.
3. Usar los hashes SHA-256 como referencia para confirmar si una textura o render realmente cambió.

## Importante

El snapshot y el manifiesto apuntan a las rutas actuales del catálogo. En `png/` se conservan las imágenes 6.0.1 de los uniformes retirados y de los actualizados que fueron reemplazados por la 6.2.0, para que el Historial siga mostrando la versión anterior.
