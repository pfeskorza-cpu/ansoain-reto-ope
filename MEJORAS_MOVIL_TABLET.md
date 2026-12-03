# ANSOÁIN · Optimización móvil y tableta

Esta entrega parte de ANSOAIN_AUDITORIA_Y_MEJORAS_PWA.zip y modifica **solo presentación responsive y caché**, sin cambiar el contenido didáctico, las respuestas ni las claves de progreso.

## Cambios
- Móvil (hasta 600 px): temas en una columna, botones de mayor superficie táctil, textos de preguntas y lectura ampliados, tarjetas y barras inferiores adaptadas a zonas seguras del dispositivo.
- Tableta (601–1100 px): rejilla de tres temas por fila, espacios de lectura amplios y límites de anchura para párrafos, rutas y tarjetas.
- Pantallas grandes: hasta cuatro temas por fila y lectura con anchura limitada.
- Espacio de estudio: pestañas adaptativas, buscador y formularios de 16 px para evitar zoom inesperado en iOS.
- Preferencias de accesibilidad: foco visible y movimiento reducido.
- Caché: nuevo identificador y precarga de las tres hojas de estilo adicionales.

## Archivos nuevos
- mobile-polish.css (inicio)
- curso-mobile.css (rutas, preguntas y temas)
- estudio-mobile.css (temario, resúmenes y esquemas)

## Verificación y límites
- Sintaxis JavaScript comprobada mediante node --check.
- Integridad y referencias de archivos comprobadas antes de empaquetar.
- Se intentó capturar una pantalla con Chromium headless, pero la ejecución agotó el tiempo disponible; **no hay validación visual ni prueba funcional móvil de esta revisión**.
- Las carencias del temario y de revisión jurídica de las preguntas siguen siendo las mismas que en la versión de origen.

## Actualización
1. Desde la app existente, exportar una copia de progreso.
2. Subir los archivos descomprimidos a la raíz del repositorio GitHub Pages, conservando las subcarpetas.
3. Esperar al despliegue verde en Actions; abrir la aplicación con conexión y recargar.
4. Comprobar misiones, preguntas y XP. No borrar datos del sitio ni desinstalar antes de verificar la copia de seguridad.
