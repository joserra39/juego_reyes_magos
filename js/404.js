/* La home se calcula desde la ubicación de este módulo, no desde la dirección que falló. */
document.getElementById("volver").href = new URL("../index.html", import.meta.url).href;
