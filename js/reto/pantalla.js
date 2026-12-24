/* Cambia la pantalla visible. Cada pantalla es { elemento, alSalir? }. */

const contenedor = document.getElementById("app");
let pantallaActual = null;

export function mostrarPantalla(pantalla, { sinScroll = false } = {}) {
  pantallaActual?.alSalir?.();
  pantallaActual = pantalla;
  document.body.classList.toggle("fit", sinScroll);
  contenedor.replaceChildren(pantalla.elemento);
  window.scrollTo(0, 0);
  pantalla.elemento.querySelector("h2").focus({ preventScroll: true });
}
