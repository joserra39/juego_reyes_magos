/* Muestra un aviso si la página no puede cifrar ni descifrar (file:// o HTTP sin cifrar).
   Es un script clásico a propósito: los navegadores no cargan módulos ES desde file://,
   así que un módulo nunca llegaría a mostrar el mensaje. */
(() => {
  "use strict";
  const disponible = location.protocol !== "file:" && window.isSecureContext && Boolean(window.crypto?.subtle);
  if (!disponible) document.getElementById("aviso-contexto").hidden = false;
})();
