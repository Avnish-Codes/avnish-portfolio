/**
 * ═══════════════════════════════════════════════════════════════
 *  app.js — Avnish Mish
 * a Portfolio
 *  Handles: Theme toggle, GitHub API, Intersection Observer,
 *           Magnetic button effect, Copy email, Live clock
 * ═══════════════════════════════════════════════════════════════
 */

/* ─────────────────────────────────────────
   1. THEME MANAGEMENT (Dark / Light Toggle)
   Persisted via localStorage key: 'portfolio-theme'
───────────────────────────────────────── */
const THEME_KEY = "portfolio-theme";
const htmlEl = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");

/**
 * Applies the given theme ('dark' | 'light') to <html>
 * and saves the preference to localStorage.
 */
function applyTheme(theme) {
  if (theme === "dark") {
    htmlEl.classList.add("dark");
  } else {
    htmlEl.classList.remove("dark");
  }
  localStorage.setItem(THEME_KEY, theme);
}

/**
 * Reads saved preference on page load.
 * Falls back to 'dark' if no preference stored.
 */
function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved || "dark");
}

// Wire up the toggle button
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const isDark = htmlEl.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
  });
}

// Run on page load
loadTheme();

/* ─────────────────────────────────────────
   2. LUCIDE ICONS — render all icons
───────────────────────────────────────── */

function renderLucideIcons() {
  if (
    window.lucide &&
    typeof window.lucide.createIcons === "function"
  ) {
    window.lucide.createIcons();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  renderLucideIcons();

  initClock();
  initGitHub();
  initScrollReveal();
  initMagneticButtons();
  initCopyEmail();
  initNavbarScroll();
});

/* ─────────────────────────────────────────
   3. LIVE CLOCK (IST)    
   Updates every second in the "Currently" card
───────────────────────────────────────── */
function initClock() {
  const timeEl = document.getElementById("live-time");
  const dateEl = document.getElementById("live-date");

  function tick() {
    // Force IST locale output
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const dateStr = now.toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    if (timeEl) timeEl.textContent = timeStr;
    if (dateEl) dateEl.textContent = dateStr;
  }

  tick(); // immediate first render
  setInterval(tick, 1000);
}

/* ─────────────────────────────────────────
   4. GITHUB API
   Fetches public profile data & displays it.
   Replace 'avnishmishra' with your actual GitHub username.
───────────────────────────────────────── */
const GITHUB_USERNAME = "Avnish-Codes"; // ← CHANGE THIS to your real username

async function fetchGitHubProfile(username) {
  const url = `https://api.github.com/users/${username}`;
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github.v3+json" },
  });
  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }
  return response.json();
}

function initGitHub() {
  const avatarEl = document.getElementById("gh-avatar");
  const nameEl = document.getElementById("gh-name");
  const usernameEl = document.getElementById("gh-username");
  const bioEl = document.getElementById("gh-bio");
  const reposEl = document.getElementById("gh-repos");
  const followersEl = document.getElementById("gh-followers");
  const followingEl = document.getElementById("gh-following");
  const statusDot = document.getElementById("gh-status-dot");
  const statusText = document.getElementById("gh-status-text");

  fetchGitHubProfile(GITHUB_USERNAME)
    .then((data) => {
      // Populate UI with fetched data
      if (avatarEl) avatarEl.src = data.avatar_url || avatarEl.src;
      if (nameEl) nameEl.textContent = data.name || GITHUB_USERNAME;
      if (usernameEl) usernameEl.textContent = `@${data.login}`;
      if (bioEl) bioEl.textContent = data.bio || "BCA Student · Developer";
      if (reposEl) reposEl.textContent = data.public_repos ?? "—";
      if (followersEl) followersEl.textContent = data.followers ?? "—";
      if (followingEl) followingEl.textContent = data.following ?? "—";

      // Success status
      if (statusDot) {
        statusDot.className = "w-1.5 h-1.5 rounded-full bg-volt inline-block";
      }
      if (statusText) {
        statusText.textContent = "Live data from GitHub API ✓";
      }
    })
    .catch((err) => {
      console.warn("[Portfolio] GitHub API fetch failed:", err.message);
      // Show graceful failure — do not break the layout
      if (statusDot) {
        statusDot.className =
          "w-1.5 h-1.5 rounded-full bg-red-500 inline-block";
      }
      if (statusText) {
        statusText.textContent =
          "Could not reach GitHub API. Showing defaults.";
      }
    });
}

/* ─────────────────────────────────────────
   5. SCROLL REVEAL — Intersection Observer
   Adds .visible to elements with class .reveal
   as they enter the viewport.
───────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger delay based on position in grid
          const delay = (i % 3) * 80; // max 160ms stagger
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delay);
          observer.unobserve(entry.target); // animate once only
        }
      });
    },
    {
      threshold: 0.08, // trigger when 8% is visible
      rootMargin: "0px 0px -40px 0px",
    },
  );

  targets.forEach((el) => observer.observe(el));
}

/* ─────────────────────────────────────────
   6. MAGNETIC BUTTON EFFECT
   Subtle mouse-follow transform on .magnetic-btn elements.
   On mouse leave, spring back to origin.
───────────────────────────────────────── */
function initMagneticButtons() {
  const magnets = document.querySelectorAll(".magnetic-btn");
  const STRENGTH = 0.35; // How strongly the button follows the cursor (0–1)

  magnets.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = (e.clientX - cx) * STRENGTH;
      const dy = (e.clientY - cy) * STRENGTH;

      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      // Spring back with CSS transition (defined inline for smoothness)
      btn.style.transform = "translate(0px, 0px)";
    });
  });
}

/* ─────────────────────────────────────────
   7. COPY EMAIL BUTTON
   Copies email to clipboard; changes button text
   to "Copied!" for 2 seconds, then reverts.
───────────────────────────────────────── */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-btn");
  const copyText = document.getElementById("copy-text");
  const copyIcon = document.getElementById("copy-icon");
  const emailEl = document.getElementById("email-display");

  if (!copyBtn || !emailEl) return;

  const EMAIL = emailEl.textContent.trim();

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);

      // ── Success state ──
      copyBtn.classList.add("copied");
      if (copyText) copyText.textContent = "Copied!";
      // Swap icon to check-circle (lucide)
if (copyIcon) {
  copyIcon.setAttribute("data-lucide", "check");
  renderLucideIcons();
}

      // ── Revert after 2 seconds ──
      setTimeout(() => {
        copyBtn.classList.remove("copied");
        if (copyText) copyText.textContent = "Copy";
        if (copyIcon) {
          copyIcon.setAttribute("data-lucide", "copy");
          renderLucideIcons();
        }
      }, 2000);
    } catch (err) {
      // Fallback for browsers that block clipboard API
      console.warn("[Portfolio] Clipboard API failed:", err);
      if (copyText) copyText.textContent = "Failed!";
      setTimeout(() => {
        if (copyText) copyText.textContent = "Copy";
      }, 2000);
    }
  });
}

/* ─────────────────────────────────────────
   8. NAVBAR SCROLL SHADOW
   Adds a shadow/blur boost when user scrolls past hero
───────────────────────────────────────── */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 60) {
        navbar.classList.add("shadow-lg", "shadow-black/20");
      } else {
        navbar.classList.remove("shadow-lg", "shadow-black/20");
      }
    },
    { passive: true },
  );
}

/* ─────────────────────────────────────────
   9. SKILL BAR ANIMATION
   Animates progress bars when they scroll into view
───────────────────────────────────────── */
function animateSkillBars() {
  const bars = document.querySelectorAll(
    ".skill-card .h-1.rounded-full.bg-cyber, .skill-card .h-1.rounded-full.bg-volt, .skill-card .h-1.rounded-full.bg-gray-500",
  );

  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.style.width;
          bar.style.width = "0%";
          bar.style.transition = "width 1s cubic-bezier(0.16, 1, 0.3, 1)";
          // Small delay to ensure the 0% renders first
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              bar.style.width = targetWidth;
            });
          });
          barObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 },
  );

  bars.forEach((bar) => barObserver.observe(bar));
}

// Run skill bar animation after icons render
window.addEventListener("DOMContentLoaded", animateSkillBars);
