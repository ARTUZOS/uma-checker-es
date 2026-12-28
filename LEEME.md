# UMA Checker ES — rediseño visual

## Ejecución
Descomprime el ZIP y abre `index.html` en un navegador moderno. No requiere servidor ni dependencias de compilación. Los datos y planes se guardan localmente en el navegador. Para ver las ilustraciones es necesaria una conexión a Internet.

## Qué cambió
- Se ajustó la presentación tomando como referencia la organización de UmaChecker: cabecera compacta, navegación superior por secciones, superficies claras, bordes finos, paneles funcionales y contenido principal centrado. La navegación lleva a Configuración, Compartir habilidades, Formación y Cómo usar.
- Nueva interfaz de planificación con cabecera, navegación por planes, panel lateral de configuración y área principal de habilidades.
- Diseño adaptable a escritorio, tablet y móvil; tarjetas, controles, filtros y estados visuales renovados.
- Selector de Umamusume con retratos y búsqueda por nombre/versión.
- Ilustraciones de Support Cards en el selector y fichas de efectos.
- Iconos de habilidad y chips de categoría/rareza; estados Factor, Evento, No obtener y habilidades doradas diferenciados.
- Carga diferida de imágenes y fallback con iniciales si el recurso no existe o el CDN no responde.
- `app.js`, `logica.js` y `datos.js` permanecen sin modificaciones: los cálculos, datos, guardado, importación/exportación y selección automática se conservan.

## Imágenes
Las imágenes se solicitan al CDN público de GameTora usando los IDs de la base de datos, no por coincidencia de nombres. Se utilizan las rutas de retratos de personajes, iconos de habilidades e ilustraciones de Support Cards. El retrato de personaje y la ilustración de Support Card se cargan por ID de personaje/carta; el icono de habilidad se solicita por el identificador de icono que contiene el registro de esa habilidad.

Las imágenes no están descargadas ni empaquetadas dentro del ZIP: se cargan desde GameTora cuando se abre la aplicación. Por eso necesitan Internet y pueden mostrar las iniciales si el CDN rechaza una solicitud o cambia una ruta. La disponibilidad pública de imágenes no implica autorización para redistribuir el arte; se conserva la atribución a GameTora y a los titulares correspondientes.

Si se desean usar archivos locales propios o con autorización, se pueden colocar en `recursos/umas`, `recursos/skills` y `recursos/cartas` con el ID exacto como nombre y generar el índice mediante `python3 recursos/indexar.py`. La aplicación prueba primero la imagen local y, si no está disponible, recurre al CDN.

## Pruebas realizadas
- `node pruebas/pruebas.js` — correcto: `Lógica y datos: OK`.
- `node --check app.js`, `node --check logica.js` y `node --check visual.js` — sintaxis correcta.
- `python3 -m py_compile recursos/indexar.py` — correcto.
- ZIP comprobado sin errores de integridad.

La prueba automatizada de navegador con Playwright no pudo ejecutarse en este entorno. La referencia pública usa una interfaz renderizada con JavaScript; el lector disponible permitió recuperar su estructura y navegación, pero no inspeccionar todos sus estilos calculados ni validar una comparación píxel a píxel.

## Créditos
Los datos del proyecto base se conservan con sus atribuciones originales. Las imágenes oficiales se solicitan a GameTora; los derechos del arte de Umamusume pertenecen a sus respectivos titulares. Esta aplicación es un proyecto independiente, no afiliado a Cygames ni a GameTora.
