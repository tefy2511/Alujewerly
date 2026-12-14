// =====================================================
// SERVICIO: WHATSAPP
// Arma el texto del pedido y el link para abrir WhatsApp.
// Documentación del link: https://faq.whatsapp.com/5913398998672934
// =====================================================
class WhatsappServicio {
  constructor(numero, nombreNegocio) {
    this.numero = this.normalizarNumero(numero);
    this.nombreNegocio = nombreNegocio || "";
  }

  // "3804534795" -> "5493804534795"
  // Si el número ya viene con código de país, se respeta.
  normalizarNumero(numero) {
    const digitos = String(numero || "").replace(/\D/g, "");

    // 10 dígitos = número argentino sin 0 ni 15 -> agregamos 54 9
    if (digitos.length === 10) {
      return "549" + digitos;
    }

    return digitos;
  }

  armarLink(mensaje) {
    return (
      "https://wa.me/" +
      this.numero +
      "?text=" +
      encodeURIComponent(mensaje)
    );
  }

  // ---------- Mensaje con el pedido completo ----------
  armarMensajePedido(items, total) {
    const lineas = ["¡Hola! Quiero hacer este pedido:", ""];

    items.forEach(function (item) {
      const precio =
        item.producto.precio > 0 ? formatoPrecio(item.subtotal) : "a consultar";
      lineas.push("• " + item.producto.nombre + " x" + item.cantidad + " — " + precio);
    });

    const hayPreciosAConsultar = items.some(function (item) {
      return item.producto.precio <= 0;
    });

    lineas.push("");
    lineas.push(
      "Total" +
        (hayPreciosAConsultar ? " (sin los precios a consultar)" : "") +
        ": " +
        formatoPrecio(total)
    );
    lineas.push("");
    lineas.push("¡Gracias!");

    return lineas.join("\n");
  }

  linkPedido(items, total) {
    return this.armarLink(this.armarMensajePedido(items, total));
  }

  // ---------- Consulta por un producto puntual ----------
  armarMensajeConsulta(producto) {
    return (
      "¡Hola! Me interesa este producto de " +
      this.nombreNegocio +
      ":\n\n• " +
      producto.nombre +
      (producto.precio > 0 ? " — " + formatoPrecio(producto.precio) : "")
    );
  }

  linkConsulta(producto) {
    return this.armarLink(this.armarMensajeConsulta(producto));
  }

  // ---------- Consulta general (botón flotante) ----------
  armarMensajeGeneral() {
    return "¡Hola! Quiero hacer una consulta sobre los productos de " + this.nombreNegocio + ".";
  }

  linkGeneral() {
    return this.armarLink(this.armarMensajeGeneral());
  }
}
