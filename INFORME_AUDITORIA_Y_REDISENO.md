# Auditoría y rediseño — ANSOÁIN Reto OPE

## Cambios realizados
- Inicio rediseñado, mobile-first, con accesos directos a Estudio, Preguntas, Repaso y Progreso.
- Biblioteca de 19 temas con buscador, sin bloqueos.
- La vista heredada `temario.html`, que agrupaba extractos de páginas fuera de contexto (por ejemplo, una unidad que empezaba «Por último»), deja de ser la ruta de estudio y dirige a las guías pedagógicas. Se preservan las fuentes originales en `data/`.
- Las 19 guías reciben mejoras no destructivas de accesibilidad y diseño responsive, con acceso rápido a Estudio y Preguntas.
- Mejoras de presentación de Preguntas; se conserva el motor original y su almacenamiento.
- Se actualiza el identificador de caché de la PWA.

## Limitaciones
- NO se ha reescrito ni contrastado artículo por artículo el contenido jurídico de los 19 temas.
- La eliminación de la vista extractiva no equivale a convertir todas las guías en temarios exhaustivos.
- El banco de preguntas no está revisado individualmente; el motor se mantiene.
- No se ha probado en iPhone/Android físicos.
- La conservación de claves previas evita cambios destructivos intencionados, pero se recomienda exportar copia del progreso antes de publicar.

## Criterios de validación
Se comprueban enlaces locales, presencia de los 19 archivos, sintaxis JS y JSON, integridad ZIP y renderización cuando el entorno lo permita.
