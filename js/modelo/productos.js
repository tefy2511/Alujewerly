// =====================================================
// MODELO: LISTA DE PRODUCTOS
// Acá se guardan los datos. Para cambiar un precio o una
// descripción, solo editás esta lista.
// Las fotos van primero y el video (.mp4) al final.
// =====================================================
const productos = [
  {
    nombre: "Collar nudo",
    descripcion: "Collar tipo cordón de plata 925",
    precio: 106000,
    categoria: "plata925",
    subcategoria: "collares",
    imagenes: ["imagenes/collar-nudo-1.jpg", "imagenes/collar-nudo.mp4"],
  },
  {
    nombre: "Argollas Anto",
    descripcion: "Argollas de plata 925",
    precio: 72900,
    categoria: "plata925",
    subcategoria: "aros",
    imagenes: ["imagenes/argollas-anto-2.jpg", "imagenes/argollas-anto-1.jpg"],
  },
  {
    nombre: "Collar flora",
    descripcion: "Completá la descripción",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "collares",
    imagenes: ["imagenes/collar-flora-1.jpg", "imagenes/collar-flora.mp4"],
  },
  {
    nombre: "Anillo gota",
    descripcion: "Completá la descripción",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "anillos",
    imagenes: ["imagenes/anillo-gota-1.jpg", "imagenes/anillo-gota.mp4"],
  },
  {
    nombre: "Argollitas heart",
    descripcion: "Argollitas desmontables",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "aros",
    imagenes: [
      "imagenes/argollitas-heart-3.jpg",
      "imagenes/argollitas-heart-1.jpg",
      "imagenes/argollitas-heart-2.jpg",
    ],
  },
  {
    nombre: "Anillo triple",
    descripcion: "Completá la descripción",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "anillos",
    imagenes: ["imagenes/anillo-triple-1.jpg"],
  },
  {
    nombre: "Anillo tulipán",
    descripcion: "Completá la descripción",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "anillos",
    imagenes: ["imagenes/anillo-tulipan-1.jpg", "imagenes/anillo-tulipan.mp4"],
  },
  {
    nombre: "Collar tif",
    descripcion: "Completá la descripción",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "collares",
    imagenes: [
      "imagenes/collar-tif-1.jpg",
      "imagenes/collar-tif-2.jpg",
      "imagenes/collar-tif.mp4",
    ],
  },
  {
    nombre: "Mini argollitas gold",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "plata925",
    subcategoria: "aros",
    imagenes: ["imagenes/mini-argollitas-gold-1.jpg", "imagenes/mini-argollitas-gold.mp4"],
  },

  {
    nombre: "Pasante flor",
    descripcion: "Completá la descripción",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "aros",
    imagenes: ["imagenes/pasante-flor-2.jpg", "imagenes/pasante-flor-1.jpg"],
  },
  {
    nombre: "Pulsera kali",
    descripcion: "Completá la descripción",
    precio: 0, // completá el precio
    categoria: "plata925",
    subcategoria: "pulseras",
    imagenes: ["imagenes/pulsera-kali-1.jpg"],
  },
  {
    nombre: "Argollas rous",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "plata925",
    subcategoria: "aros",
    imagenes: ["imagenes/argollas-rous-1.jpg", "imagenes/argollas-rous-2.jpg"],
  },
  {
    nombre: "Cadena double",
    descripcion: "Acero 316L",
    precio: 0,
    categoria: "plata925",
    subcategoria: "collares",
    imagenes: ["imagenes/cadena-double-1.jpg", "imagenes/cadena-double-2.jpg"],
  },
  {
    nombre: "Pasantes mariposa",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "acero",
    subcategoria: "aros",
    imagenes: [
      "imagenes/pasantes-mariposa-1.jpg",
      "imagenes/pasantes-mariposa-2.jpg",
      "imagenes/pasantes-mariposa.mp4",
    ],
  },
  {
    nombre: "Anillo maxi corazón",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "acero",
    subcategoria: "anillos",
    imagenes: ["imagenes/anillo-maxi-corazon-1.jpg"],
  },
  {
    nombre: "Cristales chakras",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "acero",
    subcategoria: "collares",
    imagenes: ["imagenes/cristales-chakras-1.jpg"],
  },
  {
    nombre: "Heart gold",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "acero",
    subcategoria: "collares",
    imagenes: ["imagenes/heart-gold-1.jpg"],
  },
  {
    nombre: "Cadena clapton trenzada",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "acero",
    subcategoria: "collares",
    imagenes: ["imagenes/cadena-clapton-trenzada-1.jpg"],
  },
  {
    nombre: "Pasantes laurel",
    descripcion: "Completá la descripción",
    precio: 0,
    categoria: "acero",
    subcategoria: "aros",
    imagenes: ["imagenes/pasantes-laurel.mp4"],
  },
];

// Cada producto recibe un id único y estable (p0, p1, ...)
// El carrito usa este id para guardar los productos elegidos.
productos.forEach(function (producto, indice) {
  producto.id = "p" + indice;
});
