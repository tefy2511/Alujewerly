// =====================================================
// ARRANQUE DE LA APLICACIÓN
// Primero carga los productos y después crea los modelos,
// las vistas y el controlador, y los conecta entre sí.
// =====================================================

// Quedan disponibles para probar desde la consola del navegador
let carrito = null;
let controlador = null;

function mostrarErrorDeCarga() {
  const catalogo = document.getElementById("catalogo");
  if (!catalogo) return;

  const enArchivoLocal = location.protocol === "file:";

  catalogo.innerHTML =
    '<p class="sin-productos">No se pudo cargar la lista de productos.' +
    (enArchivoLocal
      ? '<br>Si abriste el archivo con doble clic, mirá el catálogo online: ' +
        '<a href="https://alujewelry.netlify.app/">alujewelry.netlify.app</a>'
      : "<br>Probá recargar la página en unos segundos.") +
    "</p>";
}

async function iniciarAplicacion() {
  try {
    await cargarProductos();
  } catch (error) {
    mostrarErrorDeCarga();
    return;
  }

  // Modelos
  carrito = new Carrito(productos, "carrito-catalogo-joyas");
  const whatsapp = new WhatsappServicio(CONFIG.whatsapp, CONFIG.nombreNegocio);

  // Vistas
  const vistaCatalogo = new VistaCatalogo(
    document.getElementById("catalogo"),
    document.getElementById("menu")
  );

  const vistaCarrito = new VistaCarrito({
    resumen: document.getElementById("resumen"),
    contador: document.getElementById("contador-carrito"),
    panel: document.getElementById("carrito-lateral"),
    fondo: document.getElementById("fondo-carrito"),
    barra: document.getElementById("barra-carrito"),
    barraCantidad: document.getElementById("barra-cantidad"),
    barraTotal: document.getElementById("barra-total"),
    cerrar: document.getElementById("cerrar-carrito"),
  });

  // Controlador
  controlador = new CatalogoControlador({
    productos: productos,
    carrito: carrito,
    whatsapp: whatsapp,
    vistaCatalogo: vistaCatalogo,
    vistaCarrito: vistaCarrito,
    botonFlotante: document.getElementById("whatsapp-flotante"),
  });

  controlador.iniciar();
}

document.addEventListener("DOMContentLoaded", iniciarAplicacion);
