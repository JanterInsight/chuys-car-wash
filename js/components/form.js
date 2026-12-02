/* ============================================================
   form.js — validación nativa + envío por mailto
   Sin backend: compone el correo con asunto y cuerpo prellenados.
   Feedback inline (nunca alert()).
   ============================================================ */

/** Destino del correo mientras el email real sea "pendiente".
 *  TODO(alpha): sustituir por email real o endpoint Formspree. */
const DESTINATARIO = "chuyscarwash@example.com";

/** Teléfono: acepta formatos US con separadores habituales */
const PHONE_REGEX = /^[+]?[\d\s().-]{7,}$/;

/**
 * @param {HTMLFormElement} form
 */
export function initForm(form) {
  if (!form) return;

  const fields = {
    nombre: form.querySelector("#campo-nombre"),
    telefono: form.querySelector("#campo-telefono"),
    email: form.querySelector("#campo-email"),
    mensaje: form.querySelector("#campo-mensaje"),
  };

  const feedback = form.querySelector("[data-form-feedback]");
  const submitBtn = form.querySelector("[data-form-submit]");

  const setError = (input, message) => {
    const group = input.closest(".form__group");
    const errorNode = group?.querySelector(".form__error");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      group?.classList.add("has-error");
      if (errorNode) errorNode.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      group?.classList.remove("has-error");
    }
  };

  const validarCampo = (input) => {
    const value = input.value.trim();

    if (!input.checkValidity()) {
      setError(input, input.validationMessage || "Please check this field.");
      return false;
    }

    if (input === fields.telefono && value && !PHONE_REGEX.test(value)) {
      setError(input, "Please enter a valid phone number, e.g. (786) 792-1773.");
      return false;
    }

    setError(input, "");
    return true;
  };

  const mostrarFeedback = (tipo, mensaje) => {
    if (!feedback) return;
    feedback.className = `form__feedback form__feedback--${tipo} is-visible`;
    feedback.querySelector("[data-feedback-text]").textContent = mensaje;
    feedback.setAttribute("role", tipo === "error" ? "alert" : "status");
  };

  const limpiarFeedback = () => {
    if (!feedback) return;
    feedback.className = "form__feedback";
    feedback.removeAttribute("role");
  };

  // Validación al perder el foco y limpieza al escribir
  Object.values(fields).forEach((input) => {
    if (!input) return;
    input.addEventListener("blur", () => validarCampo(input));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validarCampo(input);
      limpiarFeedback();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const requeridos = [fields.nombre, fields.telefono, fields.mensaje];
    const todosValidos = requeridos.every((input) => validarCampo(input)) &&
      validarCampo(fields.email);

    if (!todosValidos) {
      mostrarFeedback("error", "Please fix the highlighted fields before sending.");
      const primerError = form.querySelector('[aria-invalid="true"]');
      primerError?.focus();
      return;
    }

    // Composición del correo (mailto)
    const nombre = fields.nombre.value.trim();
    const telefono = fields.telefono.value.trim();
    const email = fields.email.value.trim();
    const mensaje = fields.mensaje.value.trim();

    const asunto = `New inquiry from the website — ${nombre}`;
    const cuerpo = [
      `Name: ${nombre}`,
      `Phone: ${telefono}`,
      email ? `Email: ${email}` : "Email: (not provided)",
      "",
      "Message:",
      mensaje,
    ].join("\n");

    const mailtoUrl =
      `mailto:${DESTINATARIO}?subject=${encodeURIComponent(asunto)}` +
      `&body=${encodeURIComponent(cuerpo)}`;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Opening your email…";
    }

    mostrarFeedback(
      "success",
      "All set! Your email app will open with the message pre-filled. You can also reach us on WhatsApp."
    );

    window.location.href = mailtoUrl;

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar mensaje";
      }
    }, 2500);
  });
}