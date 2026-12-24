/* Mapa del tesoro. El pergamino y los adornos están en la plantilla de reto.html; aquí se
   añaden el camino, las huellas, los puntos y el pin según el punto actual (empieza en 0). */
import { TOTAL_PASOS } from "./contenido.js";
import { crearSvg, retrasar } from "./dom.js";

const PUNTOS = [
  [260, 74],
  [96, 148],
  [262, 222],
  [96, 296],
  [262, 366],
  [118, 430]
];
const TRAMOS = [
  "M48 46 C 110 10, 180 110, 260 74",
  "M260 74 C 320 118, 170 108, 96 148",
  "M96 148 C 30 190, 190 200, 262 222",
  "M262 222 C 330 262, 170 268, 96 296",
  "M96 296 C 30 336, 190 340, 262 366",
  "M262 366 C 320 400, 200 400, 118 430",
  "M118 430 C 160 470, 200 440, 236 455"
];
const PUNTO_PUZLE = PUNTOS.length - 1;
const DURACION_TRAMO = 1.1;
const SEPARACION_HUELLAS = 21;
const MARGEN_HUELLAS = 32;

/* El dibujo solo sirve si hay un punto por paso. */
export const HAY_MAPA = PUNTOS.length === TOTAL_PASOS;

export function pintarMapa(ref, actual) {
  const inicio = 0.6 + 0.16 * actual;
  const llegada = inicio + DURACION_TRAMO;

  ref("mapa").setAttribute("aria-label", `Mapa del tesoro. Estás en el punto ${actual + 1} de ${TOTAL_PASOS}. Trofeos conseguidos: ${actual}.`);
  ref("revela").setAttribute("d", TRAMOS[actual]);
  retrasar(ref("revela"), inicio);
  ref("rutas").append(...TRAMOS.map((trazo, indice) => crearRuta(trazo, estado(indice, actual))));
  ref("huellas").append(...TRAMOS.slice(0, actual + 1).flatMap((trazo, indice) => crearHuellas(trazo, indice === actual ? inicio : null)));
  ref("nodos").append(...PUNTOS.map((punto, indice) => crearPunto(punto, indice, estado(indice, actual), llegada)));

  const [x, y] = PUNTOS[actual];
  ref("lugar-pin").setAttribute("transform", `translate(${x} ${y - 27}) scale(.85)`);
  retrasar(ref("pin"), llegada);
}

function estado(indice, actual) {
  if (indice < actual) return "hecho";
  return indice === actual ? "actual" : "futuro";
}

function crearRuta(trazo, estadoTramo) {
  const ruta = crearSvg("path", { class: "ruta", d: trazo });
  if (estadoTramo === "futuro") ruta.classList.add("futura");
  if (estadoTramo === "actual") ruta.setAttribute("mask", "url(#mk)");
  return ruta;
}

/* Las huellas de tramos ya recorridos se ven fijas; las del actual aparecen una a una desde "inicio". */
function crearHuellas(trazo, inicio) {
  const camino = crearSvg("path", { d: trazo });
  const cuantas = Math.max(0, Math.floor((camino.getTotalLength() - MARGEN_HUELLAS * 2) / SEPARACION_HUELLAS));
  return Array.from({ length: cuantas }, (_, indice) => {
    const distancia = MARGEN_HUELLAS + indice * SEPARACION_HUELLAS;
    const punto = camino.getPointAtLength(distancia);
    const siguiente = camino.getPointAtLength(distancia + 1);
    const angulo = Math.atan2(siguiente.y - punto.y, siguiente.x - punto.x) * 180 / Math.PI;
    const lado = indice % 2 ? 5 : -5;
    const huella = crearSvg("g", { class: "huella" },
      crearSvg("ellipse", { cx: 2, rx: 5, ry: 2.8 }),
      crearSvg("ellipse", { cx: -6, rx: 2.8, ry: 2.2 }));
    if (inicio !== null) {
      huella.classList.add("nueva");
      retrasar(huella, inicio + indice / cuantas);
    }
    return crearSvg("g", {
      transform: `translate(${punto.x.toFixed(1)} ${punto.y.toFixed(1)}) rotate(${angulo.toFixed(1)}) translate(0 ${lado})`
    }, huella);
  });
}

function crearPunto([x, y], indice, estadoPunto, llegada) {
  const punto = crearSvg("g", { class: estadoPunto, transform: `translate(${x} ${y})` },
    crearSvg("circle", { class: "aro", r: 27 }),
    crearSvg("circle", { class: "disco", r: 23 }),
    ...dibujoDelPunto(indice, estadoPunto));
  if (estadoPunto === "actual") punto.append(crearSvg("circle", { class: "pulso", r: 27 }));
  return retrasar(punto, llegada);
}

function dibujoDelPunto(indice, estadoPunto) {
  const numero = String(indice + 1);
  if (estadoPunto === "hecho") {
    const trofeo = crearSvg("g", { class: "pop" }, crearSvg("use", { href: "#trofeo", transform: "scale(1.6)" }));
    return [
      retrasar(trofeo, 0.35 + indice * 0.16),
      crearSvg("circle", { cx: 17, cy: -17, r: 9, fill: "#2b1d12" }),
      crearSvg("text", { class: "mini", x: 17, y: -13, "text-anchor": "middle" }, numero)
    ];
  }
  if (indice === PUNTO_PUZLE) return [crearSvg("use", { href: "#puzle" })];
  return [crearSvg("text", { class: "num", y: 10, "text-anchor": "middle" }, numero)];
}
