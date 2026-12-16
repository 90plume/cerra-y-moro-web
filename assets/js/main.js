// ============================================================
// Cerra y Moro - comportamiento del sitio
// ============================================================

// Email que recibe las consultas del formulario. COMPLETAR.
const EMAIL_CONTACTO = "contacto@ejemplo.com";

// Año en el pie
document.getElementById("year").textContent = new Date().getFullYear();

// Header con fondo al hacer scroll
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Menú en celulares
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
  header.classList.toggle("menu-open", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    header.classList.remove("menu-open");
  })
);

// Link activo del menú según la sección visible
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Aparición suave de elementos
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        reveal.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

// Formulario: abre el correo del visitante con la consulta armada.
// (Más adelante se puede conectar a un servicio como Formspree para que llegue sin abrir el correo.)
const form = document.getElementById("contact-form");
const status = form.querySelector(".form-status");
form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const data = new FormData(form);
  const nombre = (data.get("nombre") || "").trim();
  const email = (data.get("email") || "").trim();
  const mensaje = (data.get("mensaje") || "").trim();
  status.className = "form-status";
  if (!nombre || !mensaje || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    status.textContent = "Completá nombre, un email válido y el mensaje.";
    status.classList.add("is-error");
    return;
  }
  const cuerpo = [
    `Nombre: ${nombre}`,
    `Empresa: ${data.get("empresa") || "-"}`,
    `Email: ${email}`,
    `Teléfono: ${data.get("telefono") || "-"}`,
    `Servicio: ${data.get("servicio")}`,
    "",
    mensaje,
  ].join("\n");
  const asunto = `Consulta web - ${data.get("servicio")}`;
  window.location.href = `mailto:${EMAIL_CONTACTO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  status.textContent = "¡Gracias! Se abrió tu correo para enviar la consulta.";
  status.classList.add("is-ok");
});
