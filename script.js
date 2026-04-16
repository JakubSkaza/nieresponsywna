const body = document.body;
const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");
const themeToggle = document.getElementById("themeToggle");

const resizeOverlay = document.getElementById("resizeOverlay");
const resizeOverlayText = document.getElementById("resizeOverlayText");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let followerX = mouseX;
let followerY = mouseY;

let resizeActiveTimeout;
let resizeHideTimeout;

// ---------- THEME ----------
const savedTheme = localStorage.getItem("sns-theme");

if (savedTheme === "dark") {
  body.classList.add("theme-dark");
  themeToggle.textContent = "light mode";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("theme-dark");

  const isDark = body.classList.contains("theme-dark");
  localStorage.setItem("sns-theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "light mode" : "dark mode";
});

// ---------- CURSOR ----------
function animateCursor() {
  followerX += (mouseX - followerX) * 0.14;
  followerY += (mouseY - followerY) * 0.14;

  if (cursor) {
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  }

  if (follower) {
    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
  }

  requestAnimationFrame(animateCursor);
}

window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;
});

document.querySelectorAll("a, button, .sidebar-box, .hero__inner").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    body.classList.add("cursor-hover");
  });

  el.addEventListener("mouseleave", () => {
    body.classList.remove("cursor-hover");
  });
});

animateCursor();

// ---------- RESIZE OVERLAY ----------
function getResizeMessage(width) {
  if (width <= 600) return "Naprawdę.";
  if (width <= 700) return "To nie jest ten format.";
  if (width <= 800) return "Widzę, co robisz.";
  if (width <= 1000) return "Robi się ciasno.";
  if (width <= 1200) return "Od biedy...";
  return "";
}

function showResizeOverlay() {
  const width = window.innerWidth;
  const message = getResizeMessage(width);

  clearTimeout(resizeActiveTimeout);
  clearTimeout(resizeHideTimeout);

  if (!message) {
    resizeOverlay.classList.remove("is-visible", "is-glitching");
    resizeOverlay.setAttribute("aria-hidden", "true");

    resizeHideTimeout = setTimeout(() => {
      resizeOverlayText.textContent = "";
      resizeOverlayText.dataset.text = "";
    }, 120);

    return;
  }

  resizeOverlayText.textContent = message;
  resizeOverlayText.dataset.text = message;

  resizeOverlay.classList.add("is-visible", "is-glitching");
  resizeOverlay.setAttribute("aria-hidden", "false");

  resizeActiveTimeout = setTimeout(() => {
    resizeOverlay.classList.remove("is-glitching");

    resizeHideTimeout = setTimeout(() => {
      resizeOverlay.classList.remove("is-visible");
      resizeOverlay.setAttribute("aria-hidden", "true");

      setTimeout(() => {
        resizeOverlayText.textContent = "";
        resizeOverlayText.dataset.text = "";
      }, 160);
    }, 700);
  }, 250);
}

window.addEventListener("resize", showResizeOverlay);

// ---------- COUNTER ----------
async function loadVisitorCounter() {
  const counterEl = document.getElementById("counter-value");
  if (!counterEl) return;

  try {
    const response = await fetch("/.netlify/functions/counter", {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Counter request failed");
    }

    const data = await response.json();

    if (!data.ok || typeof data.count !== "number") {
      throw new Error("Invalid counter data");
    }

    counterEl.textContent = String(data.count).padStart(6, "0");
  } catch (error) {
    counterEl.textContent = "------";
  }
}

// uruchom po załadowaniu DOM
window.addEventListener("DOMContentLoaded", () => {
  loadVisitorCounter();
});