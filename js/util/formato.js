// =====================================================
// AYUDAS DE FORMATO
// =====================================================

// "$106.000"
function formatoPrecio(numero) {
  return "$" + Number(numero || 0).toLocaleString("es-AR");
}

// Si el precio todavía no está cargado (0), avisamos que se consulta
function textoPrecio(precio) {
  return precio > 0 ? formatoPrecio(precio) : "Precio a consultar";
}

// Evita que un nombre con < o > rompa el HTML
function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
