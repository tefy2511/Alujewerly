// =====================================================
//   LISTA DE PRODUCTOS  ·  ESTE ES EL ÚNICO ARCHIVO
//   QUE HAY QUE EDITAR PARA AGREGAR O QUITAR PRODUCTOS
// =====================================================
//
// CÓMO AGREGAR UN PRODUCTO
//   1. Creá una carpeta en  imagenes/productos/  con el nombre del
//      producto en minúsculas y con guiones. Ejemplo: "collar-luna".
//   2. Poné las fotos adentro, numeradas: 1.jpg, 2.jpg, 3.jpg ...
//      Los videos van en .mp4 y siguen la misma numeración.
//   3. Copiá un bloque de abajo, pegalo al final de la lista, cambiá
//      los datos y guardá.
//
// CÓMO QUITAR UN PRODUCTO
//   Borrá su bloque completo (desde { hasta },), y listo.
//
// CÓMO MARCAR SIN STOCK
//   Agregá la línea:   stock: false,
//   El producto queda visible en el catálogo con el cartel "Sin stock"
//   y no se puede agregar al carrito.
//
// REGLAS DE LOS NOMBRES DE ARCHIVOS
//   - Sin acentos, sin ñ, sin espacios y siempre en minúsculas.
//   - Fotos: .jpg   Videos: .mp4
//   - Para que las fotos aparezcan, la carpeta tiene que llamarse
//     igual que el producto: "Anillo tulipán" -> anillo-tulipan
//
// La categoría tiene que ser una de estas: plata925, acero, enchapadoOro
// El precio va sin puntos ni signos: 106000  (si no hay precio, poné 0)
// =====================================================

const PRODUCTOS = [
  {
    nombre: "Collar nudo",
    categoria: "plata925",
    precio: 106000,
    descripcion: "Collar tipo cordón de plata 925",
    fotos: ["1.jpg", "2.mp4"],
  },
  {
    nombre: "Argollas Anto",
    categoria: "plata925",
    precio: 72900,
    descripcion: "Argollas de plata 925",
    fotos: ["2.jpg", "1.jpg"],
  },
  {
    nombre: "Collar flora",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg", "2.mp4"],
  },
  {
    nombre: "Anillo gota",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg", "2.mp4"],
  },
  {
    nombre: "Argollitas heart",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Argollitas desmontables",
    fotos: ["3.jpg", "1.jpg", "2.jpg"],
  },
  {
    nombre: "Anillo triple",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg"],
  },
  {
    nombre: "Anillo tulipán",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg", "2.mp4"],
  },
  {
    nombre: "Collar tif",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg", "2.jpg", "3.mp4"],
  },
  {
    nombre: "Mini argollitas gold",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg", "2.mp4"],
  },
  {
    nombre: "Pasante flor",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["2.jpg", "1.jpg"],
  },
  {
    nombre: "Pulsera kali",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg"],
  },
  {
    nombre: "Argollas rous",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg", "2.jpg"],
  },
  {
    nombre: "Cadena double",
    categoria: "plata925",
    precio: 0, // completá el precio
    descripcion: "Acero 316L",
    fotos: ["1.jpg", "2.jpg"],
  },
  {
    nombre: "Pasantes mariposa",
    categoria: "acero",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg", "2.jpg", "3.mp4"],
  },
  {
    nombre: "Anillo maxi corazón",
    categoria: "acero",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg"],
  },
  {
    nombre: "Cristales chakras",
    categoria: "acero",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg"],
  },
  {
    nombre: "Heart gold",
    categoria: "acero",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg"],
  },
  {
    nombre: "Cadena clapton trenzada",
    categoria: "acero",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.jpg"],
  },
  {
    nombre: "Pasantes laurel",
    categoria: "acero",
    precio: 0, // completá el precio
    descripcion: "Completá la descripción",
    fotos: ["1.mp4"],
  },

  // =====================================================
  //  MODELO PARA COPIAR Y PEGAR (borrá las // del principio)
  // =====================================================
  // {
  //   nombre: "Nombre del producto",
  //   categoria: "plata925",
  //   precio: 0,
  //   descripcion: "Descripción corta",
  //   stock: false,                 // solo si no hay stock
  //   fotos: ["1.jpg", "2.jpg"],
  // },
];

// =====================================================
//  DE ACÁ PARA ABAJO NO HACE FALTA TOCAR NADA
//  Prepara cada producto para que la página lo pueda mostrar.
// =====================================================

// "Anillo tulipán" -> "anillo-tulipan"
// Así se llama la carpeta de fotos de cada producto.
function carpetaDelProducto(nombre) {
  return String(nombre || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const productos = PRODUCTOS.map(function (producto, indice) {
  const carpeta = producto.carpeta || carpetaDelProducto(producto.nombre);

  producto.id = "p" + indice; // id fijo: no cambiar
  producto.carpeta = carpeta;

  // Si no dice nada, el producto está disponible
  producto.disponible = producto.stock !== false;

  // Une la carpeta con cada archivo: "1.jpg" -> "imagenes/productos/collar-nudo/1.jpg"
  producto.fotos = producto.fotos || [];
  producto.imagenes = producto.fotos.map(function (archivo) {
    return "imagenes/productos/" + carpeta + "/" + archivo;
  });

  return producto;
});
