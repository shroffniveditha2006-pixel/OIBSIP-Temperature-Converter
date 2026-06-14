# TempConvert Pro 🌡️

A professional, modern, fully responsive **Temperature Converter** website built with pure **HTML, CSS, and JavaScript** — no frameworks, no dependencies.

> Web Development Internship — Oasis Infobyte (Task 3)

---

## 📖 Project Description

TempConvert Pro lets users instantly convert temperatures between **Celsius (°C)**, **Fahrenheit (°F)**, and **Kelvin (K)** through a premium, mobile-app-style interface featuring glassmorphism, gradient backgrounds, and smooth animations.

## ✨ Features

- ⚡ Instant conversion between C / F / K (any direction)
- 🌡️ Accurate math with 2-decimal precision
- 📱 Fully responsive (desktop, tablet, mobile)
- 🎨 Premium UI — glassmorphism, gradients, soft shadows
- 🔄 Input validation with animated error messages
- 🚀 Zero dependencies, lightning fast
- ♿ Accessible: semantic HTML, ARIA labels, keyboard support, focus rings
- 🔍 SEO-ready meta tags

## 🛠 Technologies Used

- **HTML5** — semantic markup
- **CSS3** — custom properties, grid, flexbox, animations, glassmorphism
- **Vanilla JavaScript (ES6+)** — conversion logic & DOM interactions

## 📂 Folder Structure

```
.
├── index.html       # Main HTML page
├── style.css        # All styles
├── script.js        # Conversion logic
└── README.md        # This file
```

> In this repository the static site lives under `public/` (`tempconvert.html`, `style.css`, `script.js`) so it can be previewed alongside the dev environment. For deployment, the three files form a complete standalone site.

## ▶️ How to Run Locally

1. Download or clone this repository.
2. Open `index.html` directly in any modern browser.

Or serve it with any static server:

```bash
npx serve .
```

## 🚀 Deployment

### GitHub Pages

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select the `main` branch and `/ (root)` folder.
4. Save. Your site will be live at `https://<username>.github.io/<repo>/`.

### Vercel

1. Push the repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Other**. Build command: *(none)*. Output directory: `./`.
4. Click **Deploy**.

## 🧮 Conversion Formulas

| Conversion | Formula |
|---|---|
| Celsius → Fahrenheit | `°F = (°C × 9/5) + 32` |
| Fahrenheit → Celsius | `°C = (°F − 32) × 5/9` |
| Celsius → Kelvin     | `K = °C + 273.15` |
| Kelvin → Celsius     | `°C = K − 273.15` |
| Fahrenheit → Kelvin  | `K = (°F − 32) × 5/9 + 273.15` |
| Kelvin → Fahrenheit  | `°F = (K − 273.15) × 9/5 + 32` |

## 🖼 Screenshots

_Add screenshots of the live site here after deployment._

## 📄 License

© 2026 — All Rights Reserved. Built for educational/internship purposes.
