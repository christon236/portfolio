# John Christan — Personal Developer Portfolio

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)

A premium, production-quality personal developer portfolio website for **John Christan J** (Python Django Full-Stack Developer). Built with high visual fidelity, seamless dark glassmorphic styling, smooth animations, and a dedicated contact/connect experience.

---

## ✨ Features

- **Futuristic Dark Agency Aesthetic**: Deep charcoal (`#07090B`) palette, glassmorphic panels, and selective red accents (`#EF3F3F`).
- **Seamless Hero Composition**: Cinematic developer workstation visual seamlessly blended into the background canvas with ambient red backlighting.
- **Grouped Technical Skills**: Backend / Frontend / Databases / Tools, matching the resume.
- **Featured Projects** (with case-study pages at `#/project/<id>`):
  - **BookHero – ISBN Inventory Automation** (freelance, Dubai client): Django + React system managing 40,000+ book records.
  - **BookHero.ae – Shopify Theme Migration to Dawn** (freelance, Dubai client).
  - **Geosys Corporate Website** (internship): Django REST backend + React frontend with an inline admin panel.
  - **ENTRIX – Gym Management System**: Django app with Admin/Member/Trainer portals and eSSL biometric attendance.
- **Experience Timeline**: Roles with resume bullets, plus education, certifications and availability.
- **Dedicated Connect Page (`#/connect`)**: Availability badge (`Immediate joiner`), full contact cards, WhatsApp integration, profile specifications, and downloadable resume.
- **One-Click Direct Resume Download**: Direct download trigger for `John_Christan_Resume.pdf`.
- **Fully Responsive**: Optimized for Ultra-Wide (1920px), Desktop (1440px), Laptop (1024px), Tablet (768px), and Mobile (390px/375px).

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite 8
- **Styling**: TailwindCSS v4 + Custom Glassmorphism tokens
- **Animations**: Framer Motion + CSS Keyframe Marquees
- **Icons**: Lucide React + Custom SVG Tech Badges

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/christon236/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 📂 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── John_Christan_Resume.pdf
│   └── images/
│       ├── hero_workstation.jpg
│       ├── project_entrix.jpg
│       └── project_geosys.jpg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── GlassPanel.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   ├── TechChip.tsx
│   │   │   ├── TechIcons.tsx
│   │   │   ├── MetricCard.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   └── ContactCard.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Skills.tsx
│   │       ├── Projects.tsx
│   │       ├── Experience.tsx
│   │       └── Contact.tsx
│   ├── pages/
│   │   └── ConnectPage.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── vite.config.ts
```

---

## 👤 Author

**John Christan J**
- **Role**: Python Django Full-Stack Developer
- **Email**: [christon236@gmail.com](mailto:christon236@gmail.com)
- **LinkedIn**: [linkedin.com/in/john-christan](https://www.linkedin.com/in/john-christan)
- **GitHub**: [github.com/christon236](https://github.com/christon236)