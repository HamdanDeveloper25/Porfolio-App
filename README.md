# 🚀 Hamdan Mubarak — Portfolio

A world-class, modern portfolio website for Hamdan Mubarak — a 15-year-old certified Game Developer, Web Developer, and AI enthusiast.

Built with **React 19**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion**, and **Swiper.js**.

![Tech Stack](https://img.shields.io/badge/React-19-61DAFB?logo=react) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript) ![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)

---

## ✨ Features

- 🎨 **Dark/Light mode** with system preference detection
- ⌨️ **Animated Hero** with typewriter effect & floating tech icons
- 📊 **Skills section** with animated progress bars & categorized tech stack
- 🐙 **Live GitHub Integration** — fetches 12 most recent repos directly from GitHub API
  - Shows stars, forks, language, last updated, topics
  - Contribution calendar (embedded from ghchart.rshah.org)
  - User stats card (repos, stars, followers)
  - Graceful fallback to static data if API is rate-limited
  - 30-minute localStorage cache
- 🏆 **20-Certificate Slideshow** (crown jewel):
  - Uses Swiper.js with premium **coverflow 3D effect**
  - Click to **flip cards** (3D tilt + flip reveal credential ID & skills)
  - Mouse-tracked **3D tilt** on active cards
  - Autoplay (4s) with animated progress bar
  - Pause on hover, keyboard arrows, touch swipe, dot indicators
  - Image placeholders ready (`cert-01.png` through `cert-20.png`)
  - Beautiful gradient fallback if images aren't provided yet
- 📬 **Validated contact form** with success/error states
- ♿ **WCAG 2.1 AA** accessibility (ARIA labels, keyboard navigation, semantic HTML)
- 📱 **Fully responsive** (mobile → tablet → desktop)
- ⚡ Blazing fast — single-file build, optimized
- 🎯 Scroll progress indicator, scroll-reveal animations, back-to-top button

---

## 📁 Adding Your Certificates

Drop your certificate images into:

```
public/images/certificates/
```

Name them:
```
cert-01.png
cert-02.png
...
cert-20.png
```

**Recommended image specs:**
- Format: PNG, JPG, or WebP
- Aspect ratio: 3:2 landscape (600×400px or 1200×800px recommended)
- File size: < 500KB (optimize for web)

Then update the certificate names, issuers, dates, and descriptions in:
```
src/data/certificates.ts
```

If an image is missing, the site automatically shows a beautiful gradient placeholder with the certificate name and badge.

---

## 🛠️ Setup & Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at `http://localhost:5173`.

---

## 📂 Project Structure

```
src/
├── components/
│   ├── common/              # Navbar, Footer, ThemeToggle, ScrollToTop
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── GitHubProjects.tsx   # Live GitHub API integration
│   │   ├── Certifications.tsx   # Swiper 20-slide coverflow carousel
│   │   └── Contact.tsx
│   └── certification/
│       └── CertificateCard.tsx  # 3D tilt + flip card
├── data/
│   ├── portfolio.ts        # Personal info, skills, stats
│   ├── certificates.ts     # 20 certificate entries (edit names here)
│   └── fallbackRepos.ts    # Static repos if GitHub API fails
├── hooks/
│   ├── useTheme.ts
│   ├── useInView.ts
│   ├── useGitHubRepos.ts
│   └── useWindowSize.ts
├── App.tsx
├── main.tsx
└── index.css               # Global styles, Tailwind, animations
```

---

## 🚀 Deployment

Deploy easily to Vercel, Netlify, or GitHub Pages:

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Run `npm run build`
2. Drag-and-drop the `dist/` folder to Netlify Drop

### GitHub Pages
Push to GitHub, enable Pages with the `dist/` folder as source.

---

## 🎨 Customization Cheat Sheet

| What to change | File |
|---|---|
| Your name, bio, email, socials | `src/data/portfolio.ts` |
| Skill levels | `src/data/portfolio.ts` (`mainSkills` array) |
| Certificate names/issuers/dates | `src/data/certificates.ts` |
| GitHub username | `src/hooks/useGitHubRepos.ts` (`GITHUB_USERNAME` constant) |
| Color theme | `src/index.css` (CSS variables) |
| Fonts | `index.html` (Google Fonts link) |

---

## 📝 License

MIT © 2026 Hamdan Mubarak

— Built with 💙, ☕, and a lot of late nights.
