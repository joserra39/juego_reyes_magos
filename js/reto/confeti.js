/* Confeti sobre un lienzo a pantalla completa. */

const COLORES = {
  rosa: ["#ffc857", "#ff8a75", "#7fd8b5", "#fff1f8", "#b8a4ff"],
  azul: ["#ffc857", "#5fb3ff", "#7fd8b5", "#eef6ff", "#9ad0ff"],
  verde: ["#ffc857", "#5fd39a", "#effff6", "#b6f06a", "#ff8a75"],
  amarillo: ["#ff8a1f", "#e5484d", "#ffffff", "#8a3f00", "#2a9d6f"],
  arcoiris: ["#ff4d5e", "#ff9a3d", "#ffe14d", "#4dd07a", "#4da3ff", "#b06bff"]
};
const PAPELES_POR_LANZAMIENTO = 110;
const GRAVEDAD = 0.35;

/* Devuelve la función que lanza una ráfaga. */
export function prepararConfeti(lienzo, tema) {
  const contexto = lienzo.getContext("2d");
  const movimientoReducido = matchMedia("(prefers-reduced-motion: reduce)");
  let papeles = [];
  let animando = false;

  function ajustarTamano() {
    const densidad = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = innerWidth * densidad;
    lienzo.height = innerHeight * densidad;
    contexto.setTransform(densidad, 0, 0, densidad, 0, 0);
  }

  function animar() {
    contexto.clearRect(0, 0, innerWidth, innerHeight);
    papeles.forEach(papel => {
      mover(papel);
      dibujar(contexto, papel);
    });
    papeles = papeles.filter(papel => papel.vida > 0);
    animando = papeles.length > 0;
    if (animando) requestAnimationFrame(animar);
  }

  addEventListener("resize", ajustarTamano);
  ajustarTamano();

  return function lanzar() {
    if (movimientoReducido.matches) return;
    for (let i = 0; i < PAPELES_POR_LANZAMIENTO; i++) papeles.push(crearPapel(COLORES[tema][i % COLORES[tema].length]));
    if (animando) return;
    animando = true;
    requestAnimationFrame(animar);
  };
}

function crearPapel(color) {
  return {
    x: innerWidth / 2,
    y: innerHeight / 3,
    velocidadX: (Math.random() - 0.5) * 14,
    velocidadY: Math.random() * -12 - 2,
    ancho: Math.random() * 8 + 5,
    alto: Math.random() * 5 + 3,
    giro: Math.random() * 6,
    velocidadGiro: (Math.random() - 0.5) * 0.4,
    color,
    vida: 120
  };
}

function mover(papel) {
  papel.x += papel.velocidadX;
  papel.y += papel.velocidadY;
  papel.velocidadY += GRAVEDAD;
  papel.giro += papel.velocidadGiro;
  papel.vida--;
}

function dibujar(contexto, papel) {
  contexto.save();
  contexto.translate(papel.x, papel.y);
  contexto.rotate(papel.giro);
  contexto.globalAlpha = Math.min(1, papel.vida / 30);
  contexto.fillStyle = papel.color;
  contexto.fillRect(-papel.ancho / 2, -papel.alto / 2, papel.ancho, papel.alto);
  contexto.restore();
}
