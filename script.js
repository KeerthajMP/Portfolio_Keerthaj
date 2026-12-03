// KEERTHAJ MP — PORTFOLIO INTERACTIONS
// This file uses plain JavaScript (no external libraries).

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");

// Mobile navigation: open and close the menu.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after choosing a section.
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Reveal elements gently as they enter the screen.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

// Simple typing effect for the hero subtitle.
const typingText = document.getElementById("typingText");
const phrases = ["Future builder.", "Curious learner.", "Problem solver."];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typePhrase() {
  const currentPhrase = phrases[phraseIndex];
  typingText.textContent = currentPhrase.substring(0, letterIndex);

  if (!deleting && letterIndex < currentPhrase.length) {
    letterIndex++;
    setTimeout(typePhrase, 95);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typePhrase, 45);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, 850);
  }
}
typePhrase();

// Dark / light theme toggle. The preference stays for this browser session.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
});

// Show the back-to-top control after scrolling.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Demo contact form: validate fields, but do not pretend to send data.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    showFormMessage("Please complete all fields before continuing.", "error");
    return;
  }
  if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address.", "error");
    return;
  }

  showFormMessage("Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.", "success");
});

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

// Project and certificate links are intentionally placeholders (#).
// Replace each href="#" in index.html with a real repository, demo, or certificate URL.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this placeholder with your real project, demo, or certificate link.");
    }
  });
});
