// =====================================================
// CONTROLADOR: CATÁLOGO + CARRITO
// Es el intermediario entre las vistas y los modelos.
// Recibe los eventos de las vistas y actualiza los datos.
// =====================================================
class CatalogoControlador {
  constructor(opciones) {
    this.productos = opciones.productos;
    this.carrito = opciones.carrito;
    this.whatsapp = opciones.whatsapp;
    this.vistaCatalogo = opciones.vistaCatalogo;
    this.vistaCarrito = opciones.vistaCarrito;
    this.botonFlotante = opciones.botonFlotante || null;

    this.categoria = "todas";
    this.subcategoria = "todas";
  }

  iniciar() {
    // Catálogo -> controlador
    this.vistaCatalogo.alFiltrar = (categoria, subcategoria) =>
      this.filtrar(categoria, subcategoria);
    this.vistaCatalogo.alAgregar = (id) => this.agregar(id);
    this.vistaCatalogo.armarLinkConsulta = (id) => this.linkConsulta(id);

    // Carrito (vista) -> controlador
    this.vistaCarrito.alSumar = (id) => this.carrito.agregar(id, 1);
    this.vistaCarrito.alRestar = (id) => this.carrito.restar(id);
    this.vistaCarrito.alEliminar = (id) => this.carrito.eliminar(id);
    this.vistaCarrito.alVaciar = () => this.carrito.vaciar();

    // Carrito (modelo) -> vista
    this.carrito.suscribir(() => this.refrescarCarrito());

    // Botón flotante de WhatsApp
    if (this.botonFlotante) {
      this.botonFlotante.href = this.whatsapp.linkGeneral();
    }

    this.filtrar("todas", "todas");
    this.refrescarCarrito();
  }

  // ---------- Catálogo ----------
  filtrar(categoria, subcategoria) {
    this.categoria = categoria || "todas";
    this.subcategoria = subcategoria || "todas";

    const categoriaActual = this.categoria;
    const subcategoriaActual = this.subcategoria;

    const lista = this.productos.filter(function (producto) {
      const coincideCategoria =
        categoriaActual === "todas" || producto.categoria === categoriaActual;
      const coincideSubcategoria =
        subcategoriaActual === "todas" || producto.subcategoria === subcategoriaActual;
      return coincideCategoria && coincideSubcategoria;
    });

    this.vistaCatalogo.renderizar(lista);
    this.vistaCatalogo.marcarCategoriaActiva(this.categoria, this.subcategoria);
  }

  agregar(id) {
    this.carrito.agregar(id, 1);
  }

  // Arma el link de consulta de un producto (para el botón "Consultar")
  linkConsulta(id) {
    const producto = this.productos.find(function (p) {
      return p.id === id;
    });
    if (!producto) return "#";

    return this.whatsapp.linkConsulta(producto);
  }

  // ---------- Carrito ----------
  refrescarCarrito() {
    const items = this.carrito.obtenerItems();
    const total = this.carrito.total();
    const link = this.whatsapp.linkPedido(items, total);

    this.vistaCarrito.renderizar(items, total, link);
  }
}
