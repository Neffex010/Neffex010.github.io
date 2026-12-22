/* ============================================================
   CONTACT — formulario mailto + feedback accesible
   ============================================================ */
"use strict";

Portfolio.Contact = class {
  constructor() {
    this.utils = Portfolio.utils;
    this.form = this.utils.$("#contact-form");
    this.status = this.utils.$("#form-status");
  }

  show(msg, ok) {
    this.status.textContent = msg;
    this.status.classList.toggle("is-ok", ok);
    this.status.classList.toggle("is-err", !ok);
    this.status.hidden = false;
  }

  init() {
    if (!this.form || !this.status) return;
    this.form.addEventListener("submit", (event) => {
      // Corta siempre el envío nativo: si la validación falla, el formulario
      // no debe recargar la página con los campos en la URL.
      event.preventDefault();
      if (!this.form.reportValidity()) return;
      const data = new FormData(this.form);
      const english = Portfolio.language && Portfolio.language.current === "en";
      const to = "cabrera.luisenrique008@gmail.com";
      const subject = encodeURIComponent(
        english ? `Portfolio — message from ${data.get("nombre") || "visitor"}` : `Portafolio — mensaje de ${data.get("nombre") || "contacto"}`
      );
      const body = encodeURIComponent(
        english ? `Name: ${data.get("nombre")}\nEmail: ${data.get("email")}\n\n${data.get("mensaje")}` : `Nombre: ${data.get("nombre")}\nEmail: ${data.get("email")}\n\n${data.get("mensaje")}`
      );
      try {
        // Abre el cliente de correo con un <a> temporal para no navegar la pestaña.
        const mail = document.createElement("a");
        mail.href = `mailto:${to}?subject=${subject}&body=${body}`;
        mail.hidden = true;
        document.body.appendChild(mail);
        mail.click();
        mail.remove();
        this.show(
          english ? "Opening your email app… the message will be sent from there. Your details are only used to reply." : "Abriendo tu cliente de correo… el mensaje se enviará desde ahí. Tus datos solo se usan para responderte.",
          true
        );
      } catch (e) {
        this.show(
          english ? "Could not open your email app. Write to cabrera.luisenrique008@gmail.com" : "No se pudo abrir el correo. Escríbeme a cabrera.luisenrique008@gmail.com",
          false
        );
      }
    });
  }
};
