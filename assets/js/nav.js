export function initNavigation() {
  const header = document.querySelector("[data-site-header]");
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const mobileMenu = document.querySelector("[data-nav-mobile]");
  const dropdowns = document.querySelectorAll("[data-nav-dropdown]");

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    if (!trigger) return;

    const setDropdownOpen = (open) => {
      dropdown.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    };

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !dropdown.classList.contains("is-open");
      dropdowns.forEach((other) => {
        if (other !== dropdown) {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector("[data-dropdown-trigger]");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });
      setDropdownOpen(willOpen);
    });

    document.addEventListener("click", (event) => {
      if (dropdown.classList.contains("is-open") && !dropdown.contains(event.target)) {
        setDropdownOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dropdown.classList.contains("is-open")) {
        setDropdownOpen(false);
        trigger.focus();
      }
    });
  });

  if (toggleBtn && mobileMenu) {
    const setMenuOpen = (open) => {
      mobileMenu.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        mobileMenu.classList.contains("is-open") &&
        !mobileMenu.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }
}
