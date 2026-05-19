const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const form = document.querySelector(".contact-form");
const status = document.querySelector(".form-status");
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
};

updateHeader();
window.addEventListener("scroll", updateHeader);

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    link.blur();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = Array.from(form.querySelectorAll("input, select, textarea"));
  let valid = true;

  fields.forEach((field) => {
    const fieldValid = field.checkValidity();
    field.classList.toggle("field-error", !fieldValid);
    valid = valid && fieldValid;
  });

  if (!valid) {
    status.textContent = "Please complete the required fields before submitting.";
    status.style.color = "#9f2e22";
    return;
  }

  form.reset();
  fields.forEach((field) => field.classList.remove("field-error"));
  status.textContent = "Thank you. Your partnership inquiry has been received.";
  status.style.color = "#1f6b48";
});
