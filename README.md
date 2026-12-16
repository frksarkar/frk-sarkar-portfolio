# 🚀 Omar Faruk Sarkar | Full-Stack Engineer Portfolio

Welcome to the repository of my personal portfolio website! This project is a modern, interactive, and highly responsive web application designed to showcase my skills, experience, and the latest projects I've built as a Full-Stack Engineer.

### Live Previews
<p align="center">
  <img src="./public/readme-home.png" alt="Home Page Preview" width="48%">
  &nbsp;
  <img src="./public/readme-work.png" alt="Work Page Preview" width="48%">
</p>

## 🌐 Live Demo
Check out the live website here: [**frk-sarkar.vercel.app**](https://frk-sarkar.vercel.app/)

---

## ✨ Key Features
- **🌓 Dark/Light Mode Seamless Toggle:** Fully fledged integrated styling powered by `next-themes` and Tailwind CSS. User preferences are persistently stored.
- **⚡ Supercharged by Next.js 16 & React 19:** Utilizing the absolute latest and greatest technologies for blazing-fast SSR/SSG rendering and modern component structuring.
- **🎨 Fluid Animations:** Beautiful, non-intrusive page transitions, text fading, and entry motion graphics powered by `framer-motion`.
- **✨ Immersive Backgrounds:** Deeply customizable dynamic particle effects using `tsparticles` responding intelligently to the selected theme.
- **📱 Fully Responsive Design:** Carefully crafted UI using a Mobile-first Tailwind approach to guarantee an exceptional experience across devices (Desktop, Tablet, Mobile).
- **🛠 Code Architecture:** Clean codebase organized perfectly in components (`/components`), pages (`/pages`), and variants (`/variants`).
- **🔗 Intelligent Routing:** Built-in automatic route-state transitions and handling via Next Router.

---

## 💻 Tech Stack
| Category         | Technologies Used                                                              |
| ---------------- | ------------------------------------------------------------------------------ |
| **Framework**    | [Next.js v16](https://nextjs.org), [React v19](https://react.dev)              |
| **Styling**      | [Tailwind CSS v3](https://tailwindcss.com)                                     |
| **Animations**   | [Framer Motion](https://wwwramer.com/motion), [tsparticles](https://particles.js.org) |
| **Icons & SVG**  | [React Icons](https://react-icons.github.io/react-icons/), [Lucide React](https://lucide.dev) |
| **Language**     | TypeScript (with JS fallbacks)                                                 |
| **Packages**     | `swiper`, `react-countup`, `next-themes`, `tailwind-scrollbar`                 |

---

## 📂 Project Structure

```bash
frk-sarkar-portfolio/
├── components/         # Reusable UI components (Nav, Header, Layout, ProjectModal, Sliders)
├── pages/              # Next.js App routing (Home, About, Services, Work, Contact, _app, _document)
├── public/             # Static Assets (Images, Icons, SVGs)
├── styles/             # Global CSS & Tailwind configuration
├── variants/           # Framer motion preset animation configurations
├── package.json        # Dependencies & Scripts
├── tailwind.config.js  # Custom Tailwind theme setup (colors, fonts, screens)
└── README.md           # You are here!
```

---

## 🚀 Getting Started

To run this project locally, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/frksarkar/frk-sarkar-portfolio.git
cd frk-sarkar-portfolio
```

### 2. Install dependencies
Ensure you have `Node.js` installed.
```bash
npm install
# or
yarn install
```

### 3. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 👨‍💻 About Me
I am Omar Faruk Sarkar, a passionate Full-Stack Engineer dedicated to building modern, responsive, and robust web applications. I love solving complex problems, writing clean code, and working on impactful products using cutting-edge technologies.

### Connect with me:
- **Facebook:** [@frksarkar](https://www.facebook.com/frksarkar)
- **LinkedIn:** [frk-sarkar](https://www.linkedin.com/in/frk-sarkar/)
- **X (Twitter):** [@frk_sarkar](https://x.com/frk_sarkar)
- **Github:** [@frksarkar](https://github.com/frksarkar)
- **Email:** [frksarkar1@gmail.com](mailto:frksarkar1@gmail.com)

---

## 🔍 SEO & Social Sharing
The site is fully SEO-ready out of the box:
- **Per-page metadata** — unique title & description for every route, configured centrally in [`lib/seo.ts`](./lib/seo.ts) and rendered by [`components/Seo.tsx`](./components/Seo.tsx).
- **Canonical URLs, robots directives & Open Graph / Twitter Cards** with a branded share image (`public/og-image.jpg`, 1200×630).
- **Structured data (JSON-LD)** — `Person`, `WebSite`, `WebPage` and `BreadcrumbList` schema describing Omar Faruk Sarkar, Full-Stack Engineer.
- **Dynamic `sitemap.xml` & `robots.txt`** generated at `/sitemap.xml` and `/robots.txt` (`pages/sitemap.xml.tsx`, `pages/robots.txt.tsx`).
- **PWA manifest** (`public/manifest.webmanifest`) with 192/512 icons and an Apple touch icon, plus semantic HTML (`lang="en"`, one `<h1>` per page, descriptive alt text).
- **Custom domain?** Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` — canonical URLs, OG tags, JSON-LD, the sitemap and robots.txt all follow automatically.

---

## 📝 License
This project is [MIT](https://choosealicense.com/licenses/mit/) licensed. Feel free to use it, learn from it, or fork it as a base for your own personal portfolio!
