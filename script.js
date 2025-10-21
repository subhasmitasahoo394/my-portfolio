// ========== Typed.js effect ==========
var typed = new typed("#element", {
  strings: [
    "Java Developer",
    "React Developer",
    "Web Developer",
    "DevOps Engineer",
  ],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1000,
  loop: true
});

// ========== NAVBAR MENU TOGGLE ==========
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("open");
});

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll(".nav-links a").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 60,
        behavior: "smooth"
      });
    }
    // close menu when a link is clicked (mobile)
    navLinks.classList.remove("active");
    menuToggle.classList.remove("open");
  });
});

// ========== EXPANDABLE SECTIONS ==========
const headers = document.querySelectorAll(".toggle-header");
headers.forEach(header => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;
    const arrow = header.querySelector(".arrow");
    content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + "px";
    arrow.classList.toggle("rotate");
  });
});
