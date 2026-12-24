/* Textos, pistas y lugares del reto. {nombre}, {peluche} y {lugar} se sustituyen por los datos del enlace. */

export const LUGARES = {
  nevera: {
    label: "Nevera",
    emoji: "🧊",
    alt: "Ilustración infantil de una nevera blanca sonriente con la puerta entreabierta y una lucecita dentro, estilo cuento colorido"
  },
  cama: {
    label: "Cama",
    emoji: "🛏️",
    alt: "Ilustración infantil de una cama con edredón de estrellas y un osito de peluche sobre la almohada, estilo cuento"
  },
  bano: {
    label: "Baño",
    emoji: "🛁",
    alt: "Ilustración infantil de un cuarto de baño con bañera, pompas de jabón y patito de goma, estilo cuento"
  },
  zapatos: {
    label: "Zapatos",
    emoji: "👟",
    alt: "Ilustración infantil de un par de zapatos infantiles junto a una puerta, estilo cuento colorido"
  },
  sofa: {
    label: "Sofá",
    emoji: "🛋️",
    alt: "Ilustración infantil de un sofá cómodo de salón con cojines de colores, estilo cuento"
  },
  cocina: {
    label: "Cocina",
    emoji: "🍳",
    alt: "Ilustración infantil de una cocina alegre con olla humeante y sartén, estilo cuento colorido"
  },
  arbol: {
    label: "Árbol",
    emoji: "🎄",
    alt: "Ilustración infantil de un árbol de Navidad verde con luces, bolas de colores y estrella dorada, estilo cuento"
  }
};

export const CONTENIDO = {
  bienvenida: {
    img: "bienvenida.webp",
    alt: "Ilustración infantil estilo cuento: los tres Reyes Magos Melchor, Gaspar y Baltasar sobre sus camellos bajo una estrella brillante, con una caja pequeña de carbón dulce en primer plano, colores cálidos y noche azul",
    texto: "¡Hola {nombre}! Los Reyes Magos se han quedado sin energía mágica y han dejado carbón. Solo alguien muy valiente puede devolver la magia y encontrar su tesoro. ¿Aceptas la misión?"
  },
  pistas: [{
      titulo: "Pista 1: El frío",
      texto: "Soy un armario que siempre tiene frío y guardo la leche y el yogur. ¿Dónde estoy?",
      extra: "Si me abres, se enciende una lucecita.",
      correcta: "nevera",
      opciones: ["nevera", "cama", "bano", "zapatos"]
    },
    {
      titulo: "Pista 2: El sueño",
      texto: "Por la noche vas a mí y con {peluche} duermes feliz. Mira bajo mi almohada.",
      extra: "Soy blandita y estoy en tu habitación.",
      correcta: "cama",
      opciones: ["sofa", "cama", "cocina", "bano"]
    },
    {
      titulo: "Pista 3: El lavabo",
      texto: "Con agua y jabón me usas y los dientes te dejo como lunas. ¿Dónde guardas tu cepillo?",
      extra: "Aquí te lavas las manos antes de comer.",
      correcta: "bano",
      opciones: ["bano", "nevera", "arbol", "zapatos"]
    },
    {
      titulo: "Pista 4: Los zapatos",
      texto: "Siempre en pareja, junto a la puerta, esperando para salir a la calle.",
      extra: "Te los pones antes de salir de casa.",
      correcta: "zapatos",
      opciones: ["cama", "zapatos", "sofa", "cocina"]
    },
    {
      titulo: "Pista 5: El árbol",
      texto: "Soy verde y brillante, con luces y bolas. Bajo mis ramas hay algo que ronda.",
      extra: "Solo me ves en Navidad.",
      correcta: "arbol",
      opciones: ["bano", "nevera", "arbol", "zapatos"]
    }
  ],
  final: {
    img: "final.webp",
    alt: "Ilustración infantil festiva: un cofre del tesoro dorado abierto lleno de regalos envueltos con lazos de colores junto a un Belén, con estrellas y confeti brillando, estilo cuento",
    texto: "¡LO CONSEGUISTE, {nombre}! Los Reyes Magos están muy orgullosos de ti. ¡El tesoro está {lugar}!"
  }
};

/* Las pistas y, al final, la palabra secreta. */
export const TOTAL_PASOS = CONTENIDO.pistas.length + 1;

export function rellenar(texto, datos) {
  return texto.replace(/\{(\w+)\}/g, (marca, clave) => (Object.hasOwn(datos, clave) ? datos[clave] : marca));
}
