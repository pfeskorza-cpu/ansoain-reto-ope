# ANSOÁIN · Reto OPE

Aplicación web progresiva (PWA) para estudiar el temario de la oposición de Ansoáin. Publicable en GitHub Pages sin proceso de compilación.

## Publicación en GitHub Pages

1. Haz una copia de seguridad del progreso desde la aplicación que utilizas actualmente, antes de actualizar.
2. En GitHub abre `https://github.com/pfeskorza-cpu/ansoain-reto-ope`.
3. En **Add file → Upload files**, sube **el contenido de este ZIP descomprimido** a la raíz del repositorio. Debes ver `index.html`, `curso.html`, `sw.js` y las carpetas `data` e `icons` en la raíz.
4. Confirma los cambios con **Commit changes**. Si GitHub no admite sustituir archivos existentes por este método, actualízalos desde la interfaz de edición o usa Git local; no elimines todo el repositorio.
5. En **Actions**, espera a que termine correctamente `pages build and deployment`. En **Settings → Pages**, mantén `Deploy from a branch`, `main`, `/(root)`.
6. Abre `https://pfeskorza-cpu.github.io/ansoain-reto-ope/` conectado a internet. Si aparece la versión anterior, cierra la PWA, actualiza en Safari/Chrome y vuelve a abrirla.
7. Prueba Estudio, Preguntas, una sesión y la conservación del progreso antes de dar por buena la actualización.

## Estructura

- `index.html`: entrada, redirige a `curso.html`.
- `curso.html`, `curso.js`, `curso.css`: organización de estudio y preguntas.
- `estudio.html`, `estudio.js`, `estudio.css`: biblioteca de estudio.
- `pedagogia.html`, `pedagogia.js`: aprendizaje guiado disponible.
- `data/`: banco de preguntas, contenidos y fuentes originales incluidas.
- `styles.css`, `*-mobile.css`: estilos y adaptación responsive.
- `manifest.webmanifest`, `sw.js`, `icons/`: instalación y caché PWA.

## Alcance y límites

Esta es la última base de código disponible, **no una versión final con 19 temas revisados**. Hay contenidos extractivos y preguntas pendientes de validación jurídica y pedagógica. El tema 7 carece de fuente válida y el 14 está incompleto. La estructura de cinco secciones propuesta en la conversación no está implementada íntegramente en este paquete. No se ha probado este ZIP en dispositivos físicos.

No subas datos personales ni archivos de copia de progreso al repositorio público. Los archivos publicados en GitHub Pages son accesibles a terceros.
