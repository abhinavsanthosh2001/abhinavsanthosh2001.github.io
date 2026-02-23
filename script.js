// Theme toggle (persisted)
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

const saved = localStorage.getItem("theme");
if (saved) setTheme(saved);

// Default to dark, but if user prefers light, honor it (only if no saved theme)
if (!saved) {
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  setTheme(prefersLight ? "light" : "dark");
}

toggle?.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
});

// Mobile nav
const burger = document.getElementById("burger");
const mobileNav = document.getElementById("mobileNav");

function openMobileNav() {
  mobileNav.hidden = false;
  burger.setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mobileNav.classList.add("mobile--open");
    });
  });
}

function closeMobileNav() {
  burger.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("mobile--open");
}

burger?.addEventListener("click", () => {
  const expanded = burger.getAttribute("aria-expanded") === "true";
  if (expanded) {
    closeMobileNav();
  } else {
    openMobileNav();
  }
});

mobileNav?.addEventListener("transitionend", () => {
  if (!mobileNav.classList.contains("mobile--open")) {
    mobileNav.hidden = true;
  }
});

// Close mobile menu on link click
mobileNav?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    closeMobileNav();
  });
});

// Footer year
document.getElementById("year").textContent = String(new Date().getFullYear());
