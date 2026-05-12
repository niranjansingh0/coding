// Hide the loading screen after the page is ready.
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hidden"), 450);
});

const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  body.classList.add("dark");
  themeIcon.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  themeIcon.textContent = isDark ? "☀" : "☾";
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing animation for the home section.
const typingText = document.getElementById("typingText");
const typingWords = ["HTML", "CSS", "JavaScript", "Python", "AI basics"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = typingWords[wordIndex];
  typingText.textContent = currentWord.slice(0, charIndex);

  if (!deleting && charIndex < currentWord.length) {
    charIndex += 1;
    setTimeout(typeEffect, 95);
    return;
  }

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    setTimeout(typeEffect, 1100);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeEffect, 55);
    return;
  }

  deleting = false;
  wordIndex = (wordIndex + 1) % typingWords.length;
  setTimeout(typeEffect, 180);
}

typeEffect();

// Reveal sections and animate bars/counters when they enter the screen.
const revealElements = document.querySelectorAll(".reveal");
const bars = document.querySelectorAll(".progress-track span, .mini-bar span");
const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 45));

  const update = () => {
    current += step;
    if (current >= target) {
      counter.textContent = `${target}+`;
      return;
    }
    counter.textContent = current;
    requestAnimationFrame(update);
  };

  update();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");

      if (entry.target.querySelector(".progress-track, .mini-bar")) {
        entry.target.querySelectorAll(".progress-track span, .mini-bar span").forEach((bar) => {
          bar.style.width = `${bar.dataset.width}%`;
        });
      }

      if (entry.target.classList.contains("achievement-card")) {
        const counter = entry.target.querySelector(".counter");
        if (!counter.dataset.started) {
          counter.dataset.started = "true";
          animateCounter(counter);
        }
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((element) => observer.observe(element));
bars.forEach((bar) => {
  const parentCard = bar.closest(".reveal");
  if (!parentCard) {
    bar.style.width = `${bar.dataset.width}%`;
  }
});

// Highlight the active navigation link while scrolling.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");
const backToTop = document.getElementById("backToTop");

function updateScrollUI() {
  const currentY = window.scrollY;

  sections.forEach((section) => {
    const top = section.offsetTop - 110;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");

    if (currentY >= top && currentY < bottom) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
      });
    }
  });

  backToTop.classList.toggle("visible", currentY > 520);
}

window.addEventListener("scroll", updateScrollUI);
updateScrollUI();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Contact form validation.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function setError(field, message) {
  const error = field.nextElementSibling;
  error.textContent = message;
  field.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  const error = field.nextElementSibling;
  error.textContent = "";
  field.removeAttribute("aria-invalid");
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  [name, email, message].forEach(clearError);
  formStatus.textContent = "";

  if (name.value.trim().length < 2) {
    setError(name, "Please enter your name.");
    valid = false;
  }

  if (!emailPattern.test(email.value.trim())) {
    setError(email, "Please enter a valid email address.");
    valid = false;
  }

  if (message.value.trim().length < 10) {
    setError(message, "Message should be at least 10 characters.");
    valid = false;
  }

  if (!valid) return;

  contactForm.reset();
  formStatus.textContent = "Message validated successfully. Backend can be connected later.";
});

// Simple portfolio chatbot UI.
const chatbot = document.getElementById("chatbot");
const chatbotButton = document.getElementById("chatbotButton");
const closeChatbot = document.getElementById("closeChatbot");
const chatbotForm = document.getElementById("chatbotForm");
const chatbotInput = document.getElementById("chatbotInput");
const chatbotBody = document.querySelector(".chatbot-body");

chatbotButton.addEventListener("click", () => chatbot.classList.add("open"));
closeChatbot.addEventListener("click", () => chatbot.classList.remove("open"));

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatbotInput.value.trim();
  if (!question) return;

  const lowerQuestion = question.toLowerCase();
  let answer = "Suryansh is a Class 10 student learning web development, coding, technology, and AI.";

  if (lowerQuestion.includes("school")) {
    answer = "Suryansh studies at Kendriya Vidyalaya Gorakhpur.";
  } else if (lowerQuestion.includes("skill")) {
    answer = "His skills include HTML, CSS, JavaScript, basic Python, Canva/designing, and communication.";
  } else if (lowerQuestion.includes("project")) {
    answer = "His projects include a school website clone, calculator, to-do app, weather app, and this portfolio.";
  }

  chatbotBody.insertAdjacentHTML("beforeend", `<p><strong>You:</strong> ${question}</p><p><strong>Bot:</strong> ${answer}</p>`);
  chatbotInput.value = "";
  chatbotBody.scrollTop = chatbotBody.scrollHeight;
});

document.getElementById("year").textContent = new Date().getFullYear();

// Lightweight particle background drawn on canvas.
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = Array.from({ length: Math.min(90, Math.floor(window.innerWidth / 16)) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    radius: Math.random() * 2 + 1
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.strokeStyle = "rgba(57, 215, 239, 0.2)";

  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fill();

    for (let i = index + 1; i < particles.length; i += 1) {
      const other = particles[i];
      const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
      if (distance < 120) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);
