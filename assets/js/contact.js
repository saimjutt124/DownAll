document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-contact-form]");
  const statusEl = document.querySelector("[data-contact-status]");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.querySelector("#contact-name")?.value.trim() || "";
    const email = form.querySelector("#contact-email")?.value.trim() || "";
    const message = form.querySelector("#contact-message")?.value.trim() || "";

    if (!name || !email || !message) {
      statusEl.innerHTML = `
        <div class="alert alert--error" role="alert">
          <div class="alert__body">
            <div class="alert__title">Missing required fields</div>
            <div>Please enter your name, email address, and message before submitting.</div>
          </div>
        </div>
      `;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.innerHTML = `
        <div class="alert alert--error" role="alert">
          <div class="alert__body">
            <div class="alert__title">Invalid email address</div>
            <div>Please enter a valid email address so we can reply to you.</div>
          </div>
        </div>
      `;
      return;
    }

    statusEl.innerHTML = `
      <div class="alert alert--info" role="status">
        <div class="alert__body">
          <div class="alert__title">Message validated — backend mail hook ready</div>
          <div>Your inquiry form passed validation, but no email delivery backend is connected in this static environment. Connect a form handler (such as Formspree or an API route) to transmit submissions.</div>
        </div>
      </div>
    `;
  });
});
