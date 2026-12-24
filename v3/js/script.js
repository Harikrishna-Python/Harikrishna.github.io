
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Scroll progress
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const percent = max > 0 ? scrollY / max * 100 : 0;
  document.getElementById("progress").style.width = percent + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Reveal animations
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}

// Terminal
const form = document.getElementById("terminalForm");
const input = document.getElementById("terminalInput");
const output = document.getElementById("terminalOutput");

const commands = {
  help: `Available commands:
help      - Show available commands
about     - About Hari Krishna
skills    - Explore technologies
projects  - List my projects
journey   - Learning journey
github    - GitHub profile
clear     - Clear terminal`,

  about: `Name: Hari Krishna
Role: Student developer
Focus: Python, AI and software development
Goal: Become a skilled software engineer.`,

  skills: `Technologies I'm exploring:
- Python
- Artificial Intelligence
- HTML, CSS and JavaScript
- C programming
- Android development with Termux`,

  projects: `My projects:
1. JARVIS AI - Python assistant
2. ATLAS AI - AI application platform
3. HARI YOUTUBE AI - AI-assisted content workflow

Explore them in the Projects section below.`,

  journey: `CURRENT: Diploma in AIML
ONGOING: Python and C programming
FUTURE: Software engineering`,

  github: `GitHub:
https://github.com/Harikrishna-Python`
};

function addLine(content, className = "terminal-response") {
  const p = document.createElement("p");
  p.className = className;
  p.textContent = content;
  output.appendChild(p);
  output.scrollTop = output.scrollHeight;
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const command = input.value.trim().toLowerCase();
  if (!command) return;

  addLine("hari@portfolio:~$ " + command, "terminal-command");
  input.value = "";

  if (command === "clear") {
    output.replaceChildren();
    return;
  }

  if (Object.prototype.hasOwnProperty.call(commands, command)) {
    addLine(commands[command]);
  } else {
    addLine(`Command not found: ${command}\nType "help" to see available commands.`);
  }
});

// Copyright year
document.getElementById("year").textContent = new Date().getFullYear();
