# Auditoría crítica de ANSOÁIN · Reto OPE

## Diagnóstico (basado en el código y datos de la versión con 19 espacios de estudio)

| Gravedad | Hallazgo | Evidencia | Acción en esta entrega |
|---|---|---|---|
| Crítica | Material de 19 temas no equivale a curso jurídico completo | `data/curso19.js`: estado `source_based_unreviewed`, fragmentos extractivos | Se explicita el carácter extractivo en todas las pestañas. No se simula validación. |
| Crítica | Tema 7 carece de fuente válida | Registro del tema 7 y aviso de duplicación | Se mantiene bloqueado y con aviso específico. |
| Alta | Tema 14 carece de parte del ENS | Advertencia documental | Se mantiene aviso visible de cobertura incompleta. |
| Alta | “Resúmenes” eran extractos, “esquemas” eran listas de palabras | `estudio.js` original | Etiquetas y explicaciones más precisas; siguen sin ser resúmenes ni mapas jurídicos revisados. |
| Alta | El navegador podía seguir sirviendo HTML anterior indefinidamente por cache-first | `sw.js` original | Navegación network-first, con fallback offline; caché versionada. |
| Media | Espacio de estudio poco navegable en móvil | Cuatro pestañas sin buscador por tema | Buscador de unidades, selector de tema, controles grandes y enfoque de teclado. |
| Media | La copia de seguridad del curso general y del piloto son independientes | `curso.js`, `app.js` | No se modifican claves; documentar que hacen falta copias de ambos módulos. |
| Media | La cobertura real no se expresa como porcentaje de contenido validado | Métricas basadas en actividades | Se mantienen advertencias explícitas; queda pendiente rehacer métricas. |
| Alta | Las preguntas del banco general no tienen revisión jurídica individual | `data/curso19.js` | No se habilita certificación de dominio ni examen oficial global. |

## Límites

- No se ha añadido contenido jurídico inventado ni se ha alterado el banco de preguntas.
- La mejora de caché no garantiza por sí sola el comportamiento offline en todos los dispositivos.
- Las pruebas de navegador automatizadas no se completaron: la navegación localhost fue bloqueada por el entorno. No se afirma validación en iPhone/Android.
- Sigue pendiente una revisión documental, jurídica y pedagógica integral, además de casos prácticos y evaluación global verificada.

## Instalación segura

1. Exporta progreso del piloto y del curso de 19 temas por separado, si has usado ambos.
2. Descarga una copia de tu repositorio actual antes de sustituir archivos.
3. Sube el contenido de este ZIP a la raíz del repositorio (conserva `data/` e `icons/`).
4. Comprueba el despliegue en GitHub Actions y abre la web con conexión.
5. Comprueba los espacios de estudio, las preguntas y el guardado; después prueba modo avión.
6. Si hay fallos, recupera el commit anterior desde GitHub.
