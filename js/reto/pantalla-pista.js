import { mezclar } from "./aleatorio.js";
import { CONTENIDO, LUGARES, rellenar } from "./contenido.js";
import { clonarPlantilla } from "./dom.js";
import { crearImagen } from "./imagenes.js";
import { leer } from "./voz.js";

const TEXTO_ACIERTO = "¡Muy bien! Ve a ese sitio y busca una tarjeta con una letra. Cuando lo tengas, pulsa el botón.";
const TEXTO_FALLO = "¡Casi! Prueba otra vez 💪";

export function crearPantallaPista(indice, datos, { alAcertar, alSeguir }) {
  const pista = CONTENIDO.pistas[indice];
  const texto = rellenar(pista.texto, datos);
  const extra = rellenar(pista.extra, datos);
  const { elemento, ref } = clonarPlantilla("plantilla-pista");
  const opciones = mezclar(pista.opciones).map(id => ({ id, boton: crearOpcion(id, datos.carpetas) }));
  const temporizador = setTimeout(mostrarExtra, datos.segundos * 1000);

  function mostrarExtra() {
    ref("extra").hidden = false;
    ref("ayuda").setAttribute("aria-expanded", "true");
  }

  function acertar(elegida) {
    clearTimeout(temporizador);
    opciones.forEach(({ boton }) => {
      boton.disabled = true;
      if (boton !== elegida) boton.classList.add("dim");
    });
    elegida.classList.add("ok");
    ref("mensaje").textContent = "";
    ref("acierto").hidden = false;
    elemento.classList.add("resuelta");
    ref("siguiente").focus({ preventScroll: true });
    alAcertar();
    leer(TEXTO_ACIERTO);
  }

  function fallar(elegida) {
    elegida.classList.remove("ko");
    void elegida.offsetWidth; /* reinicia la animación si se falla dos veces seguidas */
    elegida.classList.add("ko");
    setTimeout(() => elegida.classList.remove("ko"), 500);
    ref("mensaje").textContent = TEXTO_FALLO;
  }

  ref("titulo").textContent = pista.titulo;
  ref("texto").textContent = texto;
  ref("extra").textContent = `💡 ${extra}`;
  ref("texto-acierto").textContent = TEXTO_ACIERTO;
  ref("opciones").append(...opciones.map(({ boton }) => boton));
  opciones.forEach(({ id, boton }) => {
    boton.addEventListener("click", () => (id === pista.correcta ? acertar(boton) : fallar(boton)));
  });
  ref("escuchar").addEventListener("click", () => leer(texto));
  ref("ayuda").addEventListener("click", () => {
    mostrarExtra();
    leer(extra);
  });
  ref("siguiente").addEventListener("click", alSeguir);

  return { elemento, alSalir: () => clearTimeout(temporizador) };
}

function crearOpcion(id, carpetas) {
  const { label, emoji, alt } = LUGARES[id];
  const { elemento, ref } = clonarPlantilla("plantilla-opcion");
  ref("emoji-dibujo").textContent = emoji;
  ref("dibujo").append(crearImagen(carpetas, `${id}.webp`, alt));
  ref("emoji").textContent = emoji;
  ref("nombre").textContent = label;
  return elemento;
}
