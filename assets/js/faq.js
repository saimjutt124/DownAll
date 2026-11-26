export function initFaqAccordions() {
  const accordions = document.querySelectorAll("[data-faq-accordion]");

  accordions.forEach((container) => {
    const items = container.querySelectorAll(".faq-item");

    items.forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      const panel = item.querySelector(".faq-panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");

        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove("is-open");
            const otherTrigger = other.querySelector(".faq-trigger");
            if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
          }
        });

        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });
  });
}
