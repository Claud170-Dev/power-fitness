/* ============================================================
   POWER FITNESS — Interacciones
   ============================================================ */
"use strict";

/* ---------- Header con fondo al hacer scroll ---------- */
const header = document.getElementById("header");

const onScrollHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
};
window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();

/* ---------- Menú móvil ---------- */
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

/* ---------- Link activo según la sección visible ---------- */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav__link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => sectionObserver.observe(section));

/* ---------- Animaciones de aparición al hacer scroll ---------- */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
revealElements.forEach((el) => revealObserver.observe(el));

/* ---------- Contadores animados ---------- */
const counters = document.querySelectorAll("[data-count]");

const animateCounter = (el) => {
  const target = Number(el.dataset.count);
  const duration = 1800;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.round(target * eased).toLocaleString("es-AR");
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
counters.forEach((el) => counterObserver.observe(el));

/* ---------- FAQ: cerrar los demás al abrir uno ---------- */
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

/* ---------- Formulario: arma el mensaje y abre WhatsApp ---------- */
const form = document.getElementById("contact-form");
const successMsg = document.getElementById("form-success");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const required = form.querySelectorAll("[required]");
  let valid = true;

  required.forEach((field) => {
    const empty = !field.value.trim();
    field.classList.toggle("error", empty);
    if (empty) valid = false;
  });

  if (!valid) return;

  const name = document.getElementById("form-name").value.trim();
  const phone = document.getElementById("form-phone").value.trim();
  const goal = document.getElementById("form-goal").value;
  const message = document.getElementById("form-message").value.trim();

  const text = encodeURIComponent(
    `Hola, soy ${name} y quiero mi clase gratis en Power Fitness.\n` +
    `Objetivo: ${goal}\nMi WhatsApp: ${phone}` +
    (message ? `\nMensaje: ${message}` : "")
  );

  window.open(`https://wa.me/5493515550789?text=${text}`, "_blank", "noopener");

  successMsg.hidden = false;
  form.reset();
  setTimeout(() => { successMsg.hidden = true; }, 6000);
});

form.querySelectorAll("[required]").forEach((field) => {
  field.addEventListener("input", () => field.classList.remove("error"));
});

/* ---------- Año dinámico en el footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
