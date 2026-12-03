# ANSOÁIN · RETO OPE
## Piloto funcional 0.2 | 30 de noviembre de 2026

Aplicación web en castellano, diseñada primero para móvil. No requiere cuentas, claves de API, servicios de IA, bibliotecas externas ni suscripción durante el estudio.

## Alcance real

Este piloto desarrolla una primera vuelta didáctica a los artículos 1 a 33 de la Ley 39/2015: 10 misiones, 80 preguntas objetivas, cuatro casos prácticos y una fase final del tramo. No desarrolla todo el tema 1 ni garantiza cobertura exhaustiva de cada inciso de estos artículos. Los artículos 34 a 133, el preámbulo, las disposiciones y los temas 2 a 19 están pendientes. El bloque global permanece bloqueado.

Base documental: el archivo original «TEMA 1 Ley 39 2015.pdf» de OPE ANSOAIN.zip, de 73 páginas. La copia declara como última modificación el 06/11/2024. Las explicaciones han sido elaboradas y contrastadas con el texto por el asistente; no han pasado una revisión humana independiente. Cada pregunta y sección del resumen identifica sus artículos y páginas. El texto literal extraído de los artículos 1–33 está integrado para consulta sin conexión. La PWA incorpora además el PDF original.

## Empezar

**Archivo HTML autocontenido.** El archivo ANSOAIN_Reto_OPE.html entregado por separado contiene el código y el contenido del piloto. Se abre con un navegador que permita ejecutar JavaScript. No depende de una conexión para resolver las preguntas. El guardado en un archivo local depende del navegador: no debe asumirse que sea estable en todas las aplicaciones de vista previa.

**Uso como app en el móvil.** Este ZIP contiene una PWA lista para alojar, no una dirección web ya publicada. La vista previa de un adjunto en ChatGPT o en Archivos puede no ejecutar JavaScript. Para utilizarla con fiabilidad como aplicación en iPhone, hay que publicar estos archivos en un alojamiento estático HTTPS.

La publicación no se ha realizado desde esta conversación. No hay un enlace de servicio activo ni sincronización en la nube.

## Publicar la PWA

1. Descomprime el ZIP y publica su contenido en un alojamiento web estático con HTTPS. index.html debe quedar en la raíz de la carpeta publicada; también se admite una subcarpeta manteniendo las rutas relativas.
2. Mantén juntos index.html, styles.css, app.js, engine.js, sw.js, manifest.webmanifest y las carpetas data e icons. Las carpetas tests y tools y este documento no son necesarias para el funcionamiento público.
3. Sirve los archivos como HTML, JavaScript, CSS, JSON y PNG con sus tipos habituales. Evita caché HTTP permanente para sw.js e index.html. No hay proceso de compilación de npm ni servidor de aplicaciones.
4. Abre el enlace HTTPS en Safari. En Compartir, utiliza Añadir a pantalla de inicio y la opción de abrir como app web cuando aparezca.
5. En la primera apertura, deja que cargue el contenido y comprueba el indicador de disponibilidad sin conexión. Activa después el modo avión, cierra y vuelve a abrir la aplicación desde su icono. Comprueba también que una respuesta se conserva al volver a abrir. Esta prueba en el dispositivo real está pendiente.

El service worker requiere HTTPS (localhost constituye una excepción para desarrollo). Abrir un archivo local no equivale a instalar la PWA. No se puede prometer que el navegador conserve su almacenamiento indefinidamente: exporta copias periódicas.

## Cómo estudiar

En Hoy elige 3, 5, 10, 20 minutos o Libre. La duración es orientativa; no corta una actividad. La biblioteca se puede consultar sin desbloqueos. Lee una misión, márcala como leída y practica sus ocho retos. La siguiente práctica se desbloquea al superar la anterior.

Una misión exige al menos 7 de 8 respuestas correctas sin pistas. El resultado asistido se explica y sirve para aprender, pero no cuenta para ese umbral. Hay opción única, selección múltiple, huecos, verdadero/falso, asociaciones, clasificaciones y ordenación mediante botones accesibles.

La fase final contiene 20 preguntas de respuesta única, dos por misión, seleccionadas del mismo banco. No es un conjunto reservado de preguntas inéditas. Se supera con al menos 16/20 y, además, al menos 1/2 en cada misión. No muestra soluciones antes de terminar. El reloj es opcional; al salir, sigue corriendo. Error y blanco puntúan cero: no hay penalización negativa. Todos estos son criterios pedagógicos, no condiciones oficiales de la convocatoria.

Los cuatro casos son ficticios. El estudiante redacta su respuesta y la contrasta con una solución y una rúbrica. Las casillas representan autoevaluación, no corrección semántica automática ni nota objetiva.

## Repaso y gamificación

Errores, respuestas con ayuda, repasos pendientes y favoritas tienen accesos propios. El calendario de repaso usa intervalos orientativos de 1, 3, 7, 14 y 30 días. Repetir inmediatamente no avanza de etapa. No hay notificaciones externas ni trabajo programado en segundo plano.

Se conceden 10 XP por un acierto sin ayuda o 5 XP con ayuda, como máximo una vez por familia de pregunta cada 24 horas. La primera superación de una misión aporta 80 XP; la primera superación de la fase final aporta 150. No hay vidas, descuentos por fallar ni obligación de mantener una racha diaria.

La etiqueta de retención reforzada requiere que al menos seis de las ocho familias de una misión tengan aciertos sin ayuda en sesiones diferentes separadas por al menos 24 horas, con su último intento también correcto sin ayuda. Es un indicador de práctica, no una probabilidad de aprobar.

## Progreso, privacidad y copias

El progreso se guarda localmente en este navegador, bajo la dirección desde la que se utilice la aplicación. No se sincroniza entre dispositivos. Cambiar de URL, de navegador o de archivo puede separar los perfiles. Borrar los datos del navegador puede eliminar el progreso.

En Perfil, exporta un JSON y guárdalo en tus archivos. Para recuperar, importa esa copia y confirma la sustitución: no se fusionan perfiles. La copia incluye las respuestas escritas en los casos; no introduzcas datos personales reales. Una copia incompatible o dañada se rechaza sin sustituir el progreso actual. El borrado exige confirmación.

No hay rastreadores, cuentas, publicidad ni fuentes remotas. El enlace voluntario al BOE necesita internet. El alojamiento que se utilice podría registrar peticiones según su propia política, pero la aplicación no envía el historial de estudio.

## Estructura mantenible

- index.html y styles.css: interfaz y diseño.
- app.js: pantallas, interacciones y persistencia local.
- engine.js: corrección, repaso, selección de examen y validación de copias.
- data/content.json: fuente editable y versionada de artículos, recursos, preguntas y casos.
- data/content.js: copia cargable por el navegador sin peticiones JSON adicionales.
- schemas/question.schema.json: esquema de referencia de las preguntas.
- sw.js, manifest.webmanifest e icons: instalación y caché offline.
- tools/rebuild.py: regeneración del contenido JS, versión de caché y HTML autocontenido.
- tests: pruebas y resultados, con sus limitaciones explícitas.

Tras modificar contenido o código, ejecutar con Python 3.10+:

```sh
python tools/rebuild.py
node tests/engine.test.cjs
node tests/service-worker.test.cjs
```

Cambios sustantivos del contenido requieren incrementar su versión y diseñar una migración. Este piloto rechaza copias de otra versión; no implementa todavía una migración editorial automática. Los esquemas y las pruebas no sustituyen la revisión del contenido jurídico.

Para una comprobación local de desarrollo en un ordenador:

```sh
python -m http.server 8765
```

Abrir http://localhost:8765 en ese ordenador. Un acceso desde el móvil a una IP de red local sin HTTPS no es equivalente para instalar el service worker.

## Fuentes técnicas de referencia

MDN, uso de service workers: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
Apple, añadir una web como app en iPhone: https://support.apple.com/es-es/guide/iphone/iphea86e5236/ios
Texto oficial para consulta externa: https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565

Consultar VALIDACION.md para distinguir pruebas realizadas de validaciones pendientes.
