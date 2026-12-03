# Validación del piloto

Fecha: 30/11/2026. Alcance: primera vuelta didáctica a los artículos 1 a 33 de la Ley 39/2015.

## Comprobaciones realizadas

- 10 misiones, 80 preguntas objetivas, cuatro casos, identificadores únicos, esquema de preguntas y referencias a artículos y páginas comprobados. El PDF incluido conserva la huella SHA-256 de la copia aportada.
- Diez grupos de pruebas de lógica de corrección, preguntas vacías, selección múltiple, normalización de huecos, muestreo equilibrado, umbrales, repasos, retención y validación de copias: superados. Incluyen la corrección de las 80 soluciones y 100 sorteos de la fase final.
- 61 comprobaciones de interfaz: superadas. Se recorrieron las diez misiones a través de sus controles, los siete formatos de respuesta y una fase final de 20 preguntas. Se comprobó la ausencia de soluciones anticipadas, la consulta de fuentes, el modo oscuro, el borrador de un caso, la autoevaluación, la serialización/exportación, la recuperación, el rechazo de una copia incorrecta, la confirmación de borrado y el agotamiento del reloj. Sin errores JavaScript registrados durante la prueba.
- La pantalla inicial se comprobó sin desbordamiento horizontal en anchos de 320, 390, 768 y 1280 píxeles. Se inspeccionaron capturas de inicio, pregunta, fase final y ajustes en modo oscuro.
- La lógica del service worker se probó con Cache y Fetch simulados: precarga, activación, conservación de cachés ajenas, recuperación de recursos sin red y estado de disponibilidad.

## Límites de la validación

Las políticas del navegador de este entorno bloquean la navegación a URL, incluso locales. Por ello, las pruebas de interfaz se ejecutaron con Chromium y emulación de pantalla móvil, inyectando el documento e implementando un almacenamiento de prueba. Se verificaron la lógica de persistencia y la recuperación a partir del JSON, pero **no se verificó la persistencia nativa real del navegador**.

La prueba del service worker utiliza APIs simuladas; **no equivale a haber instalado la PWA ni a haber realizado una prueba real en modo avión**. No se ha probado Safari en un iPhone físico ni publicado la aplicación en un alojamiento HTTPS. Tampoco se verificó que el archivo exportado llegue a la aplicación Archivos de iOS: se comprobó el contenido del archivo generado.

El contenido didáctico se ha contrastado por el asistente con el material, sin revisión humana independiente. No se certifica una actualización normativa exhaustiva ni la cobertura completa del tema.

## Prueba de aceptación pendiente en el móvil

Publicar por HTTPS; abrir en Safari; añadir a la pantalla de inicio; comprobar el indicador offline; realizar una respuesta y escribir un borrador; cerrar y reabrir; verificar su conservación; activar modo avión y repetir la apertura; exportar una copia a Archivos e importarla en otro perfil de prueba. No borrar el perfil de estudio antes de comprobar que la copia existe.

Los informes y scripts se incluyen en tests. La prueba de interfaz requiere Playwright, Chromium y el HTML autocontenido generado por tools/rebuild.py. Su almacenamiento es deliberadamente simulado y está documentado en el propio script.
