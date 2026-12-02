/* ============================================================
   whatsapp.js — construcción centralizada de enlaces wa.me
   Todo número y mensaje se define aquí para poder migrar a
   CMS/API sin tocar el HTML (Fase Alpha).
   ============================================================ */

/** Número en formato E.164 sin signos: país + número */
const WHATSAPP_NUMBER = "537867921773";

/**
 * Construye un enlace wa.me con mensaje prellenado.
 * @param {string} [message] - Texto opcional prellenado en el chat.
 * @returns {string} URL de https://wa.me/
 */
export function buildWhatsAppLink(message = "") {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Aplica el enlace de WhatsApp a todos los elementos con
 * data-whatsapp. El mensaje se toma de data-whatsapp-message.
 */
export function initWhatsAppLinks() {
  const nodes = document.querySelectorAll("[data-whatsapp]");
  nodes.forEach((node) => {
    const message = node.getAttribute("data-whatsapp-message") || "";
    node.setAttribute("href", buildWhatsAppLink(message));
    // Refuerzo de seguridad: abrir en pestaña nueva
    node.setAttribute("target", "_blank");
    node.setAttribute("rel", "noopener");
  });
}