// =====================================================
// VISTA: CARRITO
// Muestra los productos elegidos, las cantidades,
// el total y el botón para enviar el pedido por WhatsApp.
// En celular el carrito es un panel que sube desde abajo,
// así el cliente puede seguir mirando el catálogo.
// =====================================================
class VistaCarrito {
  constructor(elementos) {
    this.resumen = elementos.resumen;
    this.contador = elementos.contador;
    this.panel = elementos.panel;
    this.fondo = elementos.fondo;
    this.barra = elementos.barra;
    this.barraCantidad = elementos.barraCantidad;
    this.barraTotal = elementos.barraTotal;
    this.cerrar = elementos.cerrar;

    // El controlador reemplaza estas funciones
    this.alSumar = function () {};
    this.alRestar = function () {};
    this.alEliminar = function () {};
    this.alVaciar = function () {};

    this.abierto = false;
    this.cantidadMostrada = 0;

    this.resumen.addEventListener("click", (evento) => this.manejarClick(evento));

    if (this.barra) this.barra.addEventListener("click", () => this.abrirPanel());
    if (this.cerrar) this.cerrar.addEventListener("click", () => this.cerrarPanel());
    if (this.fondo) this.fondo.addEventListener("click", () => this.cerrarPanel());

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") this.cerrarPanel();
    });
  }

  // ---------- Panel del carrito (celular) ----------
  abrirPanel() {
    if (!this.panel) return;
    this.abierto = true;
    this.panel.classList.add("abierto");
    if (this.fondo) this.fondo.classList.add("visible");
    if (this.barra) this.barra.setAttribute("aria-expanded", "true");
    document.body.classList.add("carrito-abierto");
  }

  cerrarPanel() {
    if (!this.panel || !this.abierto) return;
    this.abierto = false;
    this.panel.classList.remove("abierto");
    if (this.fondo) this.fondo.classList.remove("visible");
    if (this.barra) this.barra.setAttribute("aria-expanded", "false");
    document.body.classList.remove("carrito-abierto");
  }

  // ---------- Eventos ----------
  manejarClick(evento) {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;

    const accion = boton.dataset.accion;
    const id = boton.dataset.id;

    if (accion === "sumar") this.alSumar(id);
    else if (accion === "restar") this.alRestar(id);
    else if (accion === "eliminar") this.alEliminar(id);
    else if (accion === "vaciar") this.alVaciar();
  }

  // ---------- Render ----------
  renderizar(items, total, linkPedido) {
    const cantidad = items.reduce(function (suma, item) {
      return suma + item.cantidad;
    }, 0);

    this.contador.textContent = cantidad > 0 ? "(" + cantidad + ")" : "";

    if (items.length === 0) {
      this.resumen.innerHTML =
        '<p class="carrito-vacio">Tu carrito está vacío.<br>' +
        "Agregá productos para armar tu pedido.</p>";
    } else {
      const filas = items.map((item) => this.fila(item)).join("");
      const hayPreciosAConsultar = items.some(function (item) {
        return item.producto.precio <= 0;
      });

      this.resumen.innerHTML =
        '<ul class="items">' +
        filas +
        "</ul>" +
        '<p class="total">Total' +
        (hayPreciosAConsultar ? "*" : "") +
        ": " +
        formatoPrecio(total) +
        "</p>" +
        (hayPreciosAConsultar
          ? '<p class="nota">* Algunos productos tienen el precio a consultar.</p>'
          : "") +
        '<a class="btn-whatsapp" href="' +
        linkPedido +
        '" target="_blank" rel="noopener">Finalizar pedido por WhatsApp</a>' +
        '<button class="vaciar" data-accion="vaciar">Vaciar carrito</button>';
    }

    this.actualizarBarra(cantidad, total);
  }

  // Barra fija de abajo (celular): siempre muestra el estado del pedido
  actualizarBarra(cantidad, total) {
    if (!this.barra) return;

    this.barraTotal.textContent = formatoPrecio(total);
    this.barraCantidad.textContent =
      cantidad === 0
        ? "Sin productos"
        : cantidad + (cantidad === 1 ? " producto" : " productos");

    this.barra.classList.toggle("vacia", cantidad === 0);

    // Aviso visual cuando el cliente agrega algo
    if (cantidad !== this.cantidadMostrada) {
      this.cantidadMostrada = cantidad;
      this.barra.classList.remove("pulso");
      void this.barra.offsetWidth;
      this.barra.classList.add("pulso");
    }
  }

  fila(item) {
    const producto = item.producto;
    const portada = primeraImagen(producto.imagenes);

    const miniatura = portada
      ? '<img class="miniatura" src="' + portada + '" alt="">'
      : '<div class="miniatura sin-foto"></div>';

    const precio =
      producto.precio > 0 ? formatoPrecio(item.subtotal) : "A consultar";

    return (
      '<li class="item">' +
      miniatura +
      '<div class="item-datos">' +
      '<p class="item-nombre">' +
      escaparHtml(producto.nombre) +
      "</p>" +
      '<p class="item-precio">' +
      precio +
      "</p>" +
      '<div class="cantidad">' +
      '<button data-accion="restar" data-id="' +
      producto.id +
      '" aria-label="Restar uno">−</button>' +
      "<span>" +
      item.cantidad +
      "</span>" +
      '<button data-accion="sumar" data-id="' +
      producto.id +
      '" aria-label="Sumar uno">+</button>' +
      "</div>" +
      "</div>" +
      '<button class="quitar" data-accion="eliminar" data-id="' +
      producto.id +
      '" aria-label="Quitar">×</button>' +
      "</li>"
    );
  }
}
