"use strict";

// Replace heroImage to use another engineering visual; update heroAlt to describe it.
const PROFILE = {
  name: "Jason Tiong Ho Wei",
  roles: ["Firmware Engineer"],
  heroImage: "assets/firmware-board-realistic.webp",
  heroAlt: "Realistic illustration of a microcontroller circuit board with hardware, firmware and validation callouts"
};
document.querySelectorAll("[data-hero-image]").forEach(image => {
  image.src = PROFILE.heroImage;
  image.alt = PROFILE.heroAlt;
});

// Type, erase and repeat automatically; no on-page pause control is needed.
(() => {
  const roleText = document.querySelector("#role-text");
  const summary = document.querySelector("#role-summary");
  const reserve = document.querySelector(".role-reserve");
  const roles = PROFILE.roles.filter(role => typeof role === "string" && role.trim());
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!roleText || !roles.length) return;
  summary.textContent = roles.join(" and ") + ".";
  reserve.textContent = roles.reduce((longest, role) => role.length > longest.length ? role : longest);
  let index = 0;
  let count = roles[0].length;
  let deleting = true;
  let timer;

  function schedule(delay) { timer = window.setTimeout(step, delay); }
  function step() {
    if (reducedMotion.matches) return;
    const title = roles[index];
    count += deleting ? -1 : 1;
    roleText.textContent = title.slice(0, count);
    if (deleting && count === 0) {
      deleting = false;
      index = (index + 1) % roles.length;
      schedule(300);
    } else if (!deleting && count === title.length) {
      deleting = true;
      schedule(2200);
    } else {
      schedule(deleting ? 40 : 80);
    }
  }
  function resetForMotionPreference() {
    window.clearTimeout(timer);
    index = 0;
    count = roles[0].length;
    deleting = true;
    roleText.textContent = roles[0];
    if (!reducedMotion.matches) schedule(2200);
  }
  reducedMotion.addEventListener("change", resetForMotionPreference);
  resetForMotionPreference();
})();

// Navigation follows Main and the standalone Project section.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navbar");
const header = document.querySelector(".header");
function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
}
function setActiveSection(section) {
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", open);
});
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", () => {
    closeMenu();
    const section = link.getAttribute("href").slice(1);
    if (["home", "project"].includes(section)) setActiveSection(section);
  });
});
document.addEventListener("click", event => {
  if (!header.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 801px)").addEventListener("change", event => {
  if (event.matches) closeMenu();
});
const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting);
  if (visible.length) setActiveSection(visible[visible.length - 1].target.id);
}, { rootMargin: "-20% 0px -50% 0px", threshold: 0 });
document.querySelectorAll("main > section").forEach(section => observer.observe(section));

