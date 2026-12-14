// =====================================================
// ARRANQUE DE LA APLICACIÓN
// Crea los modelos, las vistas y el controlador,
// y los conecta entre sí.
// =====================================================

// Modelos
const carrito = new Carrito(productos, "carrito-catalogo-joyas");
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
const controlador = new CatalogoControlador({
  productos: productos,
  carrito: carrito,
  whatsapp: whatsapp,
  vistaCatalogo: vistaCatalogo,
  vistaCarrito: vistaCarrito,
  botonFlotante: document.getElementById("whatsapp-flotante"),
});

controlador.iniciar();
