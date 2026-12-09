

// Auto-update footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const siteHeader = document.querySelector(".site-header");
const mainNavLinks = document.querySelectorAll(".main-nav a");

if (navToggle && siteHeader) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteHeader.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Optional: close menu on link click (good mobile UX)
  mainNavLinks.forEach(link => {
    link.addEventListener("click", () => {
      siteHeader.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const bookingForm = document.forms.namedItem("book-now");

if (bookingForm) {
  const name = bookingForm.elements.namedItem("name");
  const phone = bookingForm.elements.namedItem("phone");
  const email = bookingForm.elements.namedItem("email");
  const contactHelp = document.getElementById("booking-contact-help");

  name.addEventListener("input", () => name.setCustomValidity(""));
  phone.addEventListener("input", () => phone.setCustomValidity(""));
  email.addEventListener("input", () => phone.setCustomValidity(""));

  bookingForm.addEventListener("submit", event => {
    if (!name.value.trim()) {
      event.preventDefault();
      name.setCustomValidity("Please enter your name.");
      name.reportValidity();
    } else if (!phone.value.trim() && !email.value.trim()) {
      event.preventDefault();
      phone.setCustomValidity(contactHelp.textContent);
      phone.reportValidity();
    }
  });
}
