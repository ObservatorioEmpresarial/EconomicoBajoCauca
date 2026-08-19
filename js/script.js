document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const backTop = document.getElementById("backTop");
  const toast = document.getElementById("toast");
  const contactForm = document.getElementById("contactForm");
  const year = document.getElementById("year");

  year.textContent = new Date().getFullYear();

  // Mobile menu
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  // Header shadow + back-to-top
  const onScroll = () => {
    const scrolled = window.scrollY > 20;
    header.classList.toggle("scrolled", scrolled);
    backTop.classList.toggle("visible", window.scrollY > 500);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Reveal animations
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Toast helper
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
  }

  // Publication buttons
  document.querySelectorAll("[data-message]").forEach(button => {
    button.addEventListener("click", () => {
      showToast(button.dataset.message);
    });
  });

  // Demonstration contact form
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.elements.nombre.value.trim();

    if (!name) {
      showToast("Por favor, escribe tu nombre.");
      return;
    }

    showToast(`Gracias, ${name}. El formulario está listo para conectarse con el correo institucional.`);
    contactForm.reset();
  });
});
