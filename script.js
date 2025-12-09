// ===== Theme toggle with persistence =====
const toggleBtn = document.getElementById("theme-toggle");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem("theme");
const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;

document.body.classList.toggle("dark", initialDark);
if (toggleBtn) toggleBtn.textContent = initialDark ? "☀️" : "🌙";

toggleBtn?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  toggleBtn.textContent = isDark ? "☀️" : "🌙";
});

// ===== Smooth scroll for in-page links =====
document.querySelectorAll("nav a[href^='#']").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const id = link.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===== Active nav highlight on scroll =====
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(document.querySelectorAll("nav a[href^='#']"));

const setActiveLink = () => {
  const scrollPos = window.scrollY + 120; // offset for header
  let currentId = sections[0]?.id;
  for (const sec of sections) {
    const top = sec.offsetTop;
    if (scrollPos >= top) currentId = sec.id;
  }
  navLinks.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
  });
};
window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

// ===== Contact form validation & submission feedback =====
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form?.addEventListener("submit", async e => {
  e.preventDefault();
  status.textContent = "";
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  // Basic validation
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    status.textContent = "Please fill in all fields.";
    status.style.color = "#ef4444";
    return;
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
  if (!emailOk) {
    status.textContent = "Please enter a valid email address.";
    status.style.color = "#ef4444";
    return;
  }

  // Send via Formspree (requires your real form action URL in index.html)
  try {
    const formData = new FormData(form);
    const res = await fetch(form.action, {
      method: form.method || "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });

    if (res.ok) {
      status.textContent = "Thanks! Your message was sent.";
      status.style.color = "";
      form.reset();
    } else {
      const data = await res.json().catch(() => ({}));
      status.textContent = data.error || "Something went wrong. Please try again.";
      status.style.color = "#ef4444";
    }
  } catch {
    status.textContent = "Network error. Please try again.";
    status.style.color = "#ef4444";
  }
});

// ===== Copy email to clipboard (optional convenience) =====
const emailLink = document.querySelector("a[href^='mailto:']");
emailLink?.addEventListener("contextmenu", e => {
  e.preventDefault();
  const email = (emailLink.getAttribute("href") || "").replace("mailto:", "");
  if (!email) return;
  navigator.clipboard.writeText(email).then(() => {
    alert("Email copied to clipboard!");
  });
});
