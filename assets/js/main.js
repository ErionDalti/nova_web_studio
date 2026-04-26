const body = document.body;
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-panel a");
const year = document.querySelector("#year");
const form = document.querySelector("#contactForm");
const formSuccess = document.querySelector("#formSuccess");
const revealItems = document.querySelectorAll(".reveal");
const projectCards = document.querySelectorAll(".project-card");

if (year) {
  year.textContent = new Date().getFullYear();
}

const closeMenu = () => {
  body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
};

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent("Kërkesë për website nga NovaWeb Studio");
  const body = encodeURIComponent(
    `Emri: ${data.get("name") || ""}\n` +
      `Email / Telefon: ${data.get("contact") || ""}\n` +
      `Tipi i projektit: ${data.get("type") || ""}\n` +
      `Buxheti: ${data.get("budget") || ""}\n\n` +
      `Mesazhi:\n${data.get("message") || ""}`
  );

  window.location.href = `mailto:erion.dalti@gmail.com?subject=${subject}&body=${body}`;
  formSuccess?.classList.add("is-visible");
  form.reset();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const activeLink = document.querySelector(`.nav-panel a[href="#${entry.target.id}"]`);
      if (entry.isIntersecting && activeLink) {
        navLinks.forEach((link) => link.classList.remove("is-active"));
        activeLink.classList.add("is-active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

projectCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 5;
    const rotateX = ((y / rect.height) - 0.5) * -5;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    card.classList.add("is-hovered");
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
    card.classList.remove("is-hovered");
  });
});
