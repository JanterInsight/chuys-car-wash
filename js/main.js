/* ============================================================
   main.js — orquestación de la página (ES module)
   Inicializa menú, galería, formulario, enlaces de WhatsApp,
   el comportamiento del botón flotante y las animaciones.
   ============================================================ */

import { initWhatsAppLinks } from "./components/whatsapp.js";
import { initMenu } from "./components/menu.js";
import { initGallery } from "./components/gallery.js";
import { initForm } from "./components/form.js";

function initWhatsAppFab() {
  const fab = document.querySelector("[data-whatsapp-fab]");
  const footer = document.querySelector("[data-footer]");
  if (!fab || !footer) return;

  // Oculta el botón cuando el footer ya es visible para no solaparse
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        fab.classList.toggle("is-hidden", entry.isIntersecting && entry.intersectionRatio > 0.35);
      });
    },
    { threshold: [0.35] }
  );
  observer.observe(footer);
}

function initReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((target) => observer.observe(target));
}

function initActiveNav() {
  const secciones = document.querySelectorAll("main section[id]");
  const enlaces = document.querySelectorAll(".nav__link[href^='#']");
  if (!secciones.length || !enlaces.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          enlaces.forEach((link) => {
            const activo = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", activo);
            if (activo) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  secciones.forEach((seccion) => observer.observe(seccion));
}

function init() {
  initWhatsAppLinks();
  initMenu(
    document.querySelector("[data-menu-toggle]"),
    document.querySelector("[data-nav-mobile]")
  );
  initGallery(
    document.querySelectorAll("[data-gallery-item]"),
    document.querySelector("[data-lightbox]")
  );
  initForm(document.querySelector("[data-contact-form]"));
  initWhatsAppFab();
  initActiveNav();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}