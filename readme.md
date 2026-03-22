# 🧑‍💻 Avnish Mishra — Developer Portfolio

A fully-functional, single-page professional developer portfolio built with HTML5, Tailwind CSS, and vanilla JavaScript (ES6+). Designed with a **Tech-Minimalist Bento Grid** layout in dark mode.

---

## 🚀 Features

| Feature               | Details                                                                     |
| --------------------- | --------------------------------------------------------------------------- |
| **Design**            | Dark Mode Bento Grid, Cyber Blue accent (`#00D4FF`), Volt Green (`#39FF14`) |
| **Theme Toggle**      | Sun/Moon button · persists in `localStorage`                                |
| **GitHub API**        | Fetches live avatar, repos, followers, following                            |
| **Scroll Animations** | Intersection Observer fades each card in as you scroll                      |
| **Magnetic Buttons**  | CTAs subtly follow your mouse cursor                                        |
| **Copy Email**        | One-click copy with animated feedback                                       |
| **Live Clock**        | Shows real-time IST in the "Currently" card                                 |
| **Skill Bars**        | Animated progress bars on scroll entry                                      |
| **Responsive**        | Mobile → Tablet → Wide-monitor Bento layout                                 |

---

## 📁 File Structure

```
portfolio/
├── index.html    ← Full single-page app (all sections + Tailwind CDN)
├── app.js        ← All JavaScript logic (well-commented)
├── avatar.png    ← AI-generated developer portrait
└── readme.md     ← This file
```

---

## 🖥️ How to Run Locally

> No build tools required. This portfolio uses CDN-hosted Tailwind and Lucide Icons.

### Option 1 — Open directly (quickest)

```bash
# Just double-click index.html in your file explorer
# OR open it via your browser:
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

### Option 2 — Local dev server (recommended for GitHub API to work)

Use VS Code's **Live Server** extension:

1. Install [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Right-click `index.html` → **"Open with Live Server"**
3. Browser opens at `http://127.0.0.1:5500`

Or use Python's built-in server:

```bash
# Python 3
python -m http.server 5500
# Then open: http://localhost:5500
```

---

## ⚙️ Customization Checklist

Before sharing your portfolio publicly, update the following:

- [ ] **Your name** — search `Avnish Mishra` in `index.html`
- [ ] **GitHub username** — change `avnishmishra` in `app.js` line ~97: `const GITHUB_USERNAME = 'avnishmishra';`
- [ ] **Email address** — change `avnish@example.com` in the `#email-display` span in `index.html`
- [ ] **Social links** — update `href` on GitHub / LinkedIn / Twitter `<a>` tags in `index.html`
- [ ] **MoodBite GitHub link** — update `href` on `#moodbite-github` anchor
- [ ] **MoodBite Live Demo** — update `href` on `#moodbite-demo` anchor
- [ ] **Resume** — link the Resume button (`#resume-btn`) to your actual PDF

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **Tailwind CSS v3** — via CDN (`cdn.tailwindcss.com`)
- **Lucide Icons** — via CDN (`unpkg.com/lucide`)
- **Vanilla JS (ES6+)** — No frameworks, no build step
- **GitHub REST API v3** — Public user endpoint
- **Web APIs used**: `IntersectionObserver`, `navigator.clipboard`, `localStorage`, `fetch`

---

## 📸 Screenshots

| Dark Mode                      | Light Mode                     |
| ------------------------------ | ------------------------------ |
| Open `index.html` and enjoy 🌑 | Click the ☀️ toggle in the nav |

---

## 📄 License

MIT — Feel free to use, modify, and share.

---

> Built with ❤️ by Avnish Mishra — BCA Student, 2026
