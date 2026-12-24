/* Recorrido de la misión: bienvenida → (mapa → pista) × 5 → mapa → palabra secreta → final.
   El avance no se guarda: al cargar la página siempre se empieza desde el principio. */
import { prepararConfeti } from "./confeti.js";
import { CONTENIDO, TOTAL_PASOS } from "./contenido.js";
import { HAY_MAPA } from "./mapa.js";
import { mostrarPantalla } from "./pantalla.js";
import { crearPantallaApoyo } from "./pantalla-apoyo.js";
import { crearPantallaBienvenida } from "./pantalla-bienvenida.js";
import { crearPantallaFinal } from "./pantalla-final.js";
import { crearPantallaMapa } from "./pantalla-mapa.js";
import { crearPantallaPalabra } from "./pantalla-palabra.js";
import { crearPantallaPista } from "./pantalla-pista.js";
import { pintarProgreso } from "./progreso.js";
import { callar } from "./voz.js";

const RAFAGAS_FINALES = 4;
const SEPARACION_RAFAGAS = 500;

export function iniciarJuego(datos) {
  const botonReiniciar = document.getElementById("reiniciar");
  const lanzarConfeti = prepararConfeti(document.getElementById("confeti"), datos.tema);
  let paso = 0;

  function irA(nuevoPaso) {
    paso = nuevoPaso;
    callar();
    botonReiniciar.hidden = paso === 0;
    pintarProgreso(Math.max(0, paso - 1), { enCurso: paso > 0 });
    if (HAY_MAPA && paso > 0) mostrarPantalla(crearPantallaMapa(paso, { alSeguir: mostrarPaso }));
    else mostrarPaso();
  }

  function mostrarPaso() {
    mostrarPantalla(crearPantallaDelPaso());
  }

  function crearPantallaDelPaso() {
    if (paso === 0) return crearPantallaBienvenida(datos, { alAceptar: () => irA(1) });
    if (paso <= CONTENIDO.pistas.length) {
      return crearPantallaPista(paso - 1, datos, { alAcertar: lanzarConfeti, alSeguir: () => irA(paso + 1) });
    }
    return crearPantallaPalabra(datos.palabra, { alAcertar: ganar });
  }

  function ganar() {
    pintarProgreso(TOTAL_PASOS, { enCurso: false });
    const final = crearPantallaFinal(datos, { alRepetir: () => irA(0), alApoyar: mostrarApoyo });
    mostrarPantalla(final);
    for (let i = 0; i < RAFAGAS_FINALES; i++) setTimeout(lanzarConfeti, i * SEPARACION_RAFAGAS);

    /* Al volver se muestra la misma pantalla final, sin repetir la voz ni el confeti. */
    function mostrarApoyo() {
      callar();
      mostrarPantalla(crearPantallaApoyo(datos, { alVolver: () => mostrarPantalla(final) }));
    }
  }

  botonReiniciar.addEventListener("click", () => {
    if (confirm("¿Quieres volver al principio de la misión?")) irA(0);
  });
  /* Si el navegador restaura la página desde su caché (atrás/adelante), también empieza de cero. */
  addEventListener("pageshow", evento => {
    if (evento.persisted) irA(0);
  });

  irA(0);
}
