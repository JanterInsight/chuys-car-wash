/* ============================================================
   gallery.js — lightbox vanilla para la galería
   Abre la ilustración ampliada, cierra con Escape, clic en el
   fondo o botón; navegación entre elementos con flechas.
   ============================================================ */

/**
 * @param {NodeListOf<HTMLElement>} items - botones de galería con
 *   data-full (id de ilustración) y data-caption / alt.
 */
export function initGallery(items, lightbox) {
  if (!items.length || !lightbox) return;

  const figureMedia = lightbox.querySelector("[data-lightbox-media]");
  const captionTitle = lightbox.querySelector("[data-lightbox-title]");
  const captionCounter = lightbox.querySelector("[data-lightbox-counter]");
  const btnClose = lightbox.querySelector("[data-lightbox-close]");
  const btnPrev = lightbox.querySelector("[data-lightbox-prev]");
  const btnNext = lightbox.querySelector("[data-lightbox-next]");

  let currentIndex = 0;
  let lastFocused = null;

  // Registro de ilustraciones: se clona el SVG del propio elemento
  // (definido una sola vez en el sprite del documento)
  const galleryData = Array.from(items).map((item) => {
    const art = item.querySelector("svg");
    return {
      art: art ? art.cloneNode(true) : null,
      caption: item.getAttribute("data-caption") || "",
    };
  });

  const render = () => {
    const entry = galleryData[currentIndex];
    if (!figureMedia || !entry) return;
    figureMedia.innerHTML = "";
    if (entry.art) {
      const art = entry.art.cloneNode(true);
      art.removeAttribute("width");
      art.removeAttribute("height");
      figureMedia.append(art);
    }
    if (captionTitle) captionTitle.textContent = entry.caption;
    if (captionCounter) {
      captionCounter.textContent = `${currentIndex + 1} / ${galleryData.length}`;
    }
  };

  const open = (index) => {
    currentIndex = index;
    lastFocused = document.activeElement;
    render();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    btnClose?.focus();
  };

  const close = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocused?.focus();
  };

  const next = () => {
    currentIndex = (currentIndex + 1) % galleryData.length;
    render();
  };

  const prev = () => {
    currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    render();
  };

  items.forEach((item, index) => {
    item.addEventListener("click", () => open(index));
  });

  btnClose?.addEventListener("click", close);
  btnNext?.addEventListener("click", next);
  btnPrev?.addEventListener("click", prev);

  // Cerrar al hacer clic en el fondo (no en la figura)
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") prev();
  });
}