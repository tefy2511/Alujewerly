// =====================================================
//  CARGA DE PRODUCTOS
//  La lista vive en  datos/productos.json  y se edita
//  desde el panel (Pages CMS) o a mano.
//
//  Este archivo ya no se toca: solo lee los datos,
//  les pone un id y arma las rutas de las fotos.
// =====================================================

const ARCHIVO_PRODUCTOS = "datos/productos.json";

// Lista que usa toda la aplicación. Se llena al cargar la página.
const productos = [];

// "Anillo tulipán" -> "anillo-tulipan"
// Se usa para identificar cada producto (id estable) y, si algún
// producto viejo tiene las fotos con nombres sueltos, para armar la ruta.
function carpetaDelProducto(nombre) {
  return String(nombre || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Acepta tres formas de foto y las deja listas para usar en la página:
//   "1.jpg"                      -> imagenes/productos/collar-nudo/1.jpg
//   "imagenes/productos/x/1.jpg" -> se usa tal cual (rutas actuales)
//   "https://..."                -> se usa tal cual
function rutaDeMedio(producto, archivo) {
  // El panel a veces guarda la ruta con "/" adelante.
  // Se lo sacamos para que funcione también en GitHub Pages,
  // que vive en una subcarpeta (/Alujewerly/).
  const ruta = String(archivo || "").trim().replace(/^\/(?!\/)/, "");
  if (!ruta) return "";
  if (
    ruta.startsWith("imagenes/") ||
    /^https?:\/\//i.test(ruta)
  ) {
    return ruta;
  }
  return "imagenes/productos/" + producto.carpeta + "/" + ruta;
}

function prepararProductos(lista) {
  const usados = {};

  return (Array.isArray(lista) ? lista : []).map(function (producto, indice) {
    const datos = Object.assign({}, producto);
    const carpeta = datos.carpeta || carpetaDelProducto(datos.nombre);

    // Id estable: no cambia aunque se reordenen los productos
    let id = "p-" + (carpeta || indice);
    if (usados[id]) {
      usados[id] += 1;
      id = id + "-" + usados[id];
    } else {
      usados[id] = 1;
    }

    datos.id = id;
    datos.carpeta = carpeta;

    // Sin la línea "stock" el producto está disponible.
    // stock: false  ->  se muestra "Sin stock" y no se puede agregar.
    datos.disponible = datos.stock !== false;

    // En el panel las fotos y los videos están en dos listas
    // separadas (así se ven bien las miniaturas). Acá se juntan
    // en una sola: primero las fotos y después los videos.
    datos.fotos = Array.isArray(datos.fotos) ? datos.fotos : [];
    datos.videos = Array.isArray(datos.videos) ? datos.videos : [];
    datos.imagenes = datos.fotos
      .concat(datos.videos)
      .map(function (archivo) {
        return rutaDeMedio(datos, archivo);
      })
      .filter(function (ruta) {
        return ruta !== "";
      });

    return datos;
  });
}

// Lee el JSON y completa la lista "productos".
// Devuelve una promesa: hay que esperarla antes de mostrar el catálogo.
async function cargarProductos() {
  const respuesta = await fetch(ARCHIVO_PRODUCTOS, { cache: "no-store" });

  if (!respuesta.ok) {
    throw new Error(
      "No se pudo leer " + ARCHIVO_PRODUCTOS + " (" + respuesta.status + ")"
    );
  }

  const lista = await respuesta.json();
  const preparados = prepararProductos(lista);

  productos.length = 0;
  preparados.forEach(function (producto) {
    productos.push(producto);
  });

  return productos;
}
