/* Lectura en voz alta con la voz del propio dispositivo. */

const hayVoz = "speechSynthesis" in window;

export function callar() {
  if (hayVoz) speechSynthesis.cancel();
}

export function leer(texto) {
  if (!hayVoz) return;
  callar();
  const locucion = new SpeechSynthesisUtterance(texto);
  locucion.lang = "es-ES";
  locucion.rate = 0.9;
  speechSynthesis.speak(locucion);
}
