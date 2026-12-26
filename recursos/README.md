# Recursos gráficos

La aplicación puede cargar ilustraciones directamente desde el CDN de GameTora usando los IDs exactos de los registros de personajes, habilidades y Support Cards. Las carpetas `umas/`, `skills/` y `cartas/` quedan disponibles para incorporar archivos locales propios o autorizados.

Para imágenes locales, usa el ID exacto como nombre de archivo y genera `indice.js` con `python3 recursos/indexar.py`. No se asignan imágenes por nombre parcial ni por orden.

La carga desde CDN requiere conexión a Internet. Consulta `../LEEME.md` para detalles y atribuciones.
