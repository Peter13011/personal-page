"use strict";


const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];


const themeToggle = $("#theme-toggle");
const root = document.documentElement;


(function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");
})();

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});


const navbar = $("#navbar");
const navLinks = $$(".nav__link");
const sections = navLinks
  .map((link) => $(link.getAttribute("href")))
  .filter(Boolean);

function onScroll() {
  
  navbar.classList.toggle("scrolled", window.scrollY > 40);

  
  const pos = window.scrollY + 120;
  let currentId = sections[0]?.id;
  for (const section of sections) {
    if (section.offsetTop <= pos) currentId = section.id;
  }
  navLinks.forEach((link) =>
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`)
  );

  
  backToTop.classList.toggle("show", window.scrollY > 600);
}


const navToggle = $("#nav-toggle");
const navMenu = $("#nav-menu");

function closeMenu() {
  navMenu.classList.remove("open");
  navToggle.classList.remove("open");
}

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  navToggle.classList.toggle("open");
});


navLinks.forEach((link) => link.addEventListener("click", closeMenu));


document.addEventListener("click", (e) => {
  if (navMenu.classList.contains("open") && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    closeMenu();
  }
});


const typingEl = $("#typing");
const roles = ["Software Engineer", "Full-stack developer"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const word = roles[roleIndex];
  typingEl.textContent = word.slice(0, charIndex);

  if (!deleting) {
    charIndex++;
    if (charIndex > word.length) {
      deleting = true;
      return setTimeout(typeLoop, 1800); 
    }
    setTimeout(typeLoop, 90);
  } else {
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      return setTimeout(typeLoop, 350);
    }
    setTimeout(typeLoop, 45);
  }
}
typeLoop();


const revealEls = $$(".reveal");


revealEls.forEach((el, i) => {
  el.style.setProperty("--reveal-delay", `${(i % 4) * 0.08}s`);
});

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      obs.unobserve(entry.target); 
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
revealEls.forEach((el) => observer.observe(el));


const backToTop = $("#back-to-top");
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

$("#year").textContent = new Date().getFullYear();


window.addEventListener("scroll", onScroll, { passive: true });
onScroll(); 