# Omar Faruk Sarkar — Full-Stack Engineer Portfolio

Personal portfolio website of **Omar Faruk Sarkar**, built to showcase my projects, skills and experience as a Full-Stack Engineer.

[![Live Site](https://img.shields.io/badge/Live-frksarkar.com-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://www.frksarkar.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

## Live Demo

**https://www.frksarkar.com**

## Preview

<p align="center">
  <img src="./public/readme-home.png" alt="Portfolio home page preview" width="48%">
  &nbsp;
  <img src="./public/readme-work.png" alt="Portfolio work page preview" width="48%">
</p>

## Features

- **Dark / light theme** — seamless theme switching powered by `next-themes`, with the user's preference persisted between visits.
- **Multi-page experience** — Home, About, Services, Work, Testimonials, Contact and a coming-soon page, built with the Next.js Pages Router.
- **Fluid motion** — page transitions, reveal animations and reusable motion presets powered by Framer Motion (`variants.ts`).
- **Immersive backgrounds** — theme-aware particle effects using `tsParticles`, plus animated gradient and SVG backgrounds.
- **Project showcase** — interactive work slider, project cards and case-study modals, alongside service, testimonial and counter sections.
- **CV preview & download** — visitors can preview the CV in an in-browser PDF viewer or download it directly.
- **Responsive by design** — mobile-first layouts that adapt cleanly across desktop, tablet and mobile screens.
- **SEO & social sharing** — per-page metadata, canonical URLs, Open Graph and Twitter Cards, JSON-LD structured data, dynamic `sitemap.xml` and `robots.txt`.
- **PWA-ready** — web app manifest, 192/512 icons and an Apple touch icon.

## Tech Stack

| Layer         | Technologies                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------- |
| **Framework** | [Next.js 16](https://nextjs.org) (Pages Router), [React 19](https://react.dev)                 |
| **Language**  | TypeScript 6                                                                                   |
| **Styling**   | Tailwind CSS 4 (`@tailwindcss/postcss`), `tailwind-scrollbar`, custom CSS                      |
| **Animation** | [Framer Motion](https://motion.dev), [tsParticles](https://particles.js.org), Swiper           |
| **UI & Icons**| React Icons, Lucide React, `next-themes`, `react-countup`                                      |
| **SEO**       | Central metadata config in `lib/seo.ts`, JSON-LD, dynamic sitemap and robots routes            |
| **Tooling**   | ESLint, PostCSS, npm / pnpm                                                                    |

## Project Structure

```text
frk-sarkar-portfolio/
├── components/          # Reusable UI (Nav, Header, Layout, sliders, project modal, CV viewer, SEO)
├── lib/                 # SEO configuration and shared hooks
├── pages/               # Next.js Pages Router routes (Home, About, Services, Work, Contact, ...)
│   ├── sitemap.xml.tsx  # Dynamically generated sitemap
│   └── robots.txt.tsx   # Dynamically generated robots.txt
├── public/              # Images, icons, CV PDF, manifest, Open Graph image
├── styles/              # Global CSS and Tailwind layers
├── variants.ts          # Reusable Framer Motion variants
├── next.config.js       # Next.js configuration (image formats, strict mode)
├── postcss.config.js    # Tailwind CSS PostCSS plugin
├── tailwind.config.js   # Theme tokens (colors, fonts, breakpoints, animations)
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20.9 or newer
- npm (or pnpm)

### 1. Clone the repository

```bash
git clone https://github.com/frksarkar/frk-sarkar-portfolio.git
cd frk-sarkar-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the site URL (optional)

The production origin is used for canonical URLs, Open Graph tags, JSON-LD, the sitemap and `robots.txt`. Create `.env.local` to override it:

```env
NEXT_PUBLIC_SITE_URL=https://www.frksarkar.com
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production

```bash
npm run build
npm start
```

## Available Scripts

| Command         | Description                       |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the development server      |
| `npm run build` | Create a production build         |
| `npm start`     | Serve the production build        |
| `npm run lint`  | Run ESLint across the project     |

## SEO & Social Sharing

- Per-page metadata is configured centrally in [`lib/seo.ts`](./lib/seo.ts) and rendered by [`components/Seo.tsx`](./components/Seo.tsx).
- Canonical URLs, robots directives and Open Graph / Twitter Cards use a branded share image (`public/og-image.jpg`, 1200×630).
- JSON-LD structured data describes `Person`, `WebSite`, `WebPage` and `BreadcrumbList` entities for Omar Faruk Sarkar, Full-Stack Engineer.
- `sitemap.xml` and `robots.txt` are generated dynamically from the SEO route list.
- Set `NEXT_PUBLIC_SITE_URL` to your production domain so every canonical link, share card and structured-data entry follows automatically.

## Connect

- **Website:** [frksarkar.com](https://www.frksarkar.com)
- **GitHub:** [@frksarkar](https://github.com/frksarkar)
- **LinkedIn:** [frk-sarkar](https://www.linkedin.com/in/frk-sarkar/)
- **X (Twitter):** [@frk_sarkar](https://x.com/frk_sarkar)
- **Facebook:** [@frksarkar](https://www.facebook.com/frksarkar)
- **Email:** [frksarkar1@gmail.com](mailto:frksarkar1@gmail.com)

## License

This project is licensed under the [MIT License](LICENSE).
