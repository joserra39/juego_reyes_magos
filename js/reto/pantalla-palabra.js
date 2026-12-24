import { mezclar } from "./aleatorio.js";
import { clonarPlantilla } from "./dom.js";
import { leer } from "./voz.js";

const ESPERA_ACIERTO = 450;
const ESPERA_FALLO = 1200;
const TEXTO_FALLO = "Mmm, ese orden no es. ¡Inténtalo otra vez! 💪";

export function crearPantallaPalabra(palabra, { alAcertar }) {
  const { elemento, ref } = clonarPlantilla("plantilla-palabra");
  const huecos = [...palabra].map(crearHueco);
  const teclas = desordenar(palabra).map(crearTecla);
  let elegidas = [];
  let bloqueado = false;

  function pintar() {
    huecos.forEach((hueco, indice) => {
      hueco.textContent = elegidas[indice]?.textContent ?? "";
      hueco.classList.toggle("full", indice < elegidas.length);
    });
    teclas.forEach(tecla => {
      tecla.disabled = elegidas.includes(tecla);
    });
  }

  function elegir(tecla) {
    if (bloqueado) return;
    elegidas.push(tecla);
    pintar();
    if (elegidas.length === palabra.length) comprobar();
  }

  function comprobar() {
    bloqueado = true;
    if (elegidas.map(tecla => tecla.textContent).join("") === palabra) {
      setTimeout(alAcertar, ESPERA_ACIERTO);
      return;
    }
    ref("huecos").classList.add("shake");
    ref("mensaje").textContent = TEXTO_FALLO;
    setTimeout(volverAEmpezar, ESPERA_FALLO);
  }

  function volverAEmpezar() {
    elegidas = [];
    bloqueado = false;
    ref("huecos").classList.remove("shake");
    ref("mensaje").textContent = "";
    pintar();
  }

  function borrarUltima() {
    if (bloqueado) return;
    elegidas.pop();
    pintar();
  }

  ref("huecos").append(...huecos);
  ref("letras").append(...teclas);
  teclas.forEach(tecla => tecla.addEventListener("click", () => elegir(tecla)));
  ref("borrar").addEventListener("click", borrarUltima);
  ref("escuchar").addEventListener("click", () => leer(ref("texto").textContent));
  return { elemento };
}

/* Evita, si es posible, que las letras salgan ya ordenadas. */
function desordenar(palabra) {
  const letras = [...palabra];
  const seRepiteUnaSola = new Set(letras).size === 1;
  let mezcladas = mezclar(letras);
  for (let intento = 0; intento < 10 && !seRepiteUnaSola && mezcladas.join("") === palabra; intento++) mezcladas = mezclar(letras);
  return mezcladas;
}

function crearHueco() {
  const hueco = document.createElement("div");
  hueco.className = "slot";
  return hueco;
}

function crearTecla(letra) {
  const tecla = document.createElement("button");
  tecla.type = "button";
  tecla.className = "key";
  tecla.textContent = letra;
  return tecla;
}
