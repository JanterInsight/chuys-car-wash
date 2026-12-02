/* ============================================================
   menu.js — navegación móvil (hamburguesa) en vanilla JS
   Cierra al pulsar un enlace, al hacer clic fuera o con Escape.
   ============================================================ */

/**
 * @param {HTMLElement} toggle - botón hamburguesa con aria-expanded
 * @param {HTMLElement} panel - contenedor del menú móvil
 */
export function initMenu(toggle, panel) {
  if (!toggle || !panel) return;

  const open = () => {
    panel.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
  };

  const close = () => {
    panel.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  const isOpen = () => panel.classList.contains("is-open");

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    isOpen() ? close() : open();
  });

  // Cerrar al pulsar cualquier enlace del panel
  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", close);
  });

  // Cerrar al hacer clic fuera del menú
  document.addEventListener("click", (event) => {
    const target = event.target;
    const insideMenu = panel.contains(target) || toggle.contains(target);
    if (isOpen() && !insideMenu) close();
  });

  // Cerrar con Escape y devolver el foco al botón
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      close();
      toggle.focus();
    }
  });
}