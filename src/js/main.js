// Ano no footer
const anoEl = document.getElementById("ano");
if (anoEl) anoEl.textContent = new Date().getFullYear();

// Header scroll shadow
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Menu mobile
const toggle = document.getElementById("menuToggle");
const nav    = document.getElementById("siteNav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("aberto", !open);
  });
  // Fecha ao clicar num link
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("aberto");
    });
  });
}

// Animação de entrada com IntersectionObserver
const revelaveis = document.querySelectorAll(
  ".pilar, .jan-card, .contato-item, .cta-card, .galeria-item, .qs-moldura"
);
revelaveis.forEach(el => el.classList.add("revelar"));

const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); observer.unobserve(e.target); } }),
  { threshold: 0.12 }
);
revelaveis.forEach(el => observer.observe(el));

// Smooth scroll para links internos com suporte a teclado
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) { e.preventDefault(); target.focus({ preventScroll: true }); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
});
