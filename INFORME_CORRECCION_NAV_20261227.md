# Correccion de navegacion global — 27/12/2026

## Diagnostico
La hoja `nav-global.css` original fijaba `bottom:0` pero no fijaba altura ni anulaba `top`/`max-height` heredados. Algunos manuales usan selectores genericos `nav` con `top:15px`, `max-height:92vh`, `align-self:start`, y estilos de enlaces. Al combinarse con el `nav` global de cinco columnas, el componente podia ocupar gran parte de la pantalla.

## Correccion
- Barra global con altura explicita de 74 px, `top:auto`, `max-height` fijo y reglas de aislamiento CSS.
- Enlaces e iconos con medidas fijas, sin herencia de estilos genericos de los manuales.
- URL de CSS versionada en las paginas que la cargan.
- No se alteran los bancos, manuales, identificadores ni claves de progreso.

## Verificacion
- Comprobada integridad del ZIP y presencia de los recursos.
- Pendiente: comprobar visualmente en Chrome/Edge y en movil real tras publicacion.
- Si la PWA instalada sigue mostrando la version anterior, cerrar y reabrir con conexion o eliminar solo la cache del sitio sin borrar almacenamiento de datos.
