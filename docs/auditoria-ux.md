# Auditoría UX y Rediseño — app-notas

## 1. Tabla de 5 heurísticas
| Heurística | Problema detectado (antes) | Solución aplicada (después) |
| :--- | :--- | :--- |
| Visibilidad del estado del sistema | Al pulsar *Agregar* no aparece confirmación ni se limpia el input. | Se añade región role="status" con mensajes visibles (ej. «Nota agregada», «Nota eliminada») y se limpia/enfoca el campo. |
| Prevención de errores | Se pueden agregar notas vacías o solo con espacios. | El botón *Agregar* permanece deshabilitado hasta que value.trim().length > 0 y se bloquea el envío vacío. |
| Control y libertad del usuario | No existe opción para borrar notas ni cancelar/deshacer una eliminación. | Cada nota incluye botón *Eliminar* y se muestra *Deshacer* temporal para restaurar la última nota borrada. |
| Consistencia y estándares | Interfaz sin estilos :root, sin <label> asociado ni foco visible uniforme. | Variables CSS en :root, <label for="nota">, un solo <h1>, espaciado uniforme y :focus-visible. |
| Diseño estético y minimalista | Elementos pegados sin jerarquía visual ni objetivos táctiles definidos. | Contenedor limpio, botones >= 44px de alto, contraste >= 4.5:1 y lista legible. |

## 2. Cambios por leyes de UX
* *Ley de Fitts:* Se elevan los botones a mínimo 44px de alto y se separa *Eliminar* del flujo principal de creación para reducir clics accidentales
* *Ley de Hick:* Se mantiene una sola acción principal (*Agregar*) deshabilitada cuando no hay texto, evitando decisiones innecesarias.
* *Ley de Miller:* Se agrupa cada nota con su acción de borrado en tarjetas breves y se limita la barra de deshacer a la última nota eliminada.

## 3. Accesibilidad y Lighthouse
* Puntaje antes: `Pendiente de captura`
* Puntaje después: >= 90 (verificar en DevTools > Lighthouse)
* Capturas del código y ejecución:
  * Antes: `![Lighthouse antes](capturas/lighthouse-antes.png)`
  * Después: `![Lighthouse después](capturas/lighthouse-despues.png)`