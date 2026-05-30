<div align="center">

<img src="./src/assets/logo.svg" width="80" alt="Devansh Gupta Portfolio Logo" />

# Devansh Gupta — Portfolio

**Full Stack Developer · AI Enthusiast · LPU CSE '26**

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge&logo=netlify)](https://devanshgupta.netlify.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Devanshrocks4-181717?style=for-the-badge&logo=github)](https://github.com/Devanshrocks4)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/devansh-gupta-559107255)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail)](mailto:devanshgupta52003@gmail.com)

</div>

---

## ✨ Overview

A high-performance, fully responsive 3D portfolio website built with **React.js + Vite + Three.js**, featuring dark/light mode, animated sections, filterable certificates, and an interactive contact form.

---

## 🖥️ Tech Stack

| Layer       | Technologies                                                                 |
|-------------|------------------------------------------------------------------------------|
| Frontend    | React 18, Vite 5, Tailwind CSS v3, Framer Motion                            |
| 3D / Canvas | Three.js, @react-three/fiber, @react-three/drei                              |
| Forms       | EmailJS Browser SDK                                                          |
| Routing     | React Router DOM v6                                                          |
| Analytics   | React GA4                                                                    |
| Icons       | React Icons (FA6), Lucide React                                              |
| Animations  | Framer Motion, CSS Transitions                                               |
| Deployment  | Netlify / Vercel / Cloudflare Pages                                          |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Devanshrocks4/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build        # Creates optimized /dist bundle
npm run preview      # Preview production build locally
```

---

## 📁 Project Structure

```
src/
├── assets/
│   ├── Certificates/    # PDF certificate files
│   ├── company/         # Company logos (Fluent Voices, Outlier)
│   ├── tech/            # Tech stack icons
│   └── index.js         # Centralized asset exports
│
├── components/
│   ├── canvas/          # Three.js 3D components (Ball, Earth, Stars, Computers)
│   ├── About.jsx        # Overview + service cards
│   ├── Achievements.jsx # 4-card achievements row
│   ├── Certificates.jsx # Searchable + filterable certificate gallery
│   ├── Contact.jsx      # EmailJS contact form
│   ├── Education.jsx    # Vertical timeline
│   ├── Experience.jsx   # Work experience timeline
│   ├── Hero.jsx         # Landing section with 3D computer
│   ├── Navbar.jsx       # Responsive nav + theme toggle
│   ├── Project.jsx      # Accordion carousel for projects
│   ├── Resume.jsx       # Downloadable resume section
│   ├── SoftSkills.jsx   # Animated skill bars
│   └── Tech.jsx         # Filterable 3D tech ball grid
│
├── constants/
│   └── index.js         # All data: projects, certs, experience, etc.
│
├── hoc/
│   └── SectionWrapper.jsx  # Scroll animation HOC
│
├── utils/
│   └── motion.js        # Framer Motion variants
│
├── App.jsx
├── index.css
├── main.jsx
└── styles.js
```

---

## ⚙️ Configuration

### EmailJS Setup (Contact Form)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create a **Service** (Gmail recommended) and note the **Service ID**
3. Create an **Email Template** with these variables:
   - `{{from_name}}`, `{{from_email}}`, `{{message}}`, `{{to_name}}`
4. Copy your **Public Key**
5. Update in `src/components/Contact.jsx`:

```js
const EJS_SERVICE  = 'your_service_id';
const EJS_TEMPLATE = 'your_template_id';
const EJS_KEY      = 'your_public_key';
const MY_EMAIL     = 'your@email.com';
```

### Google Analytics

Update the GA4 measurement ID in `src/App.jsx`:

```js
ReactGA.initialize("G-XXXXXXXXXX");
```

### Adding New Projects

Edit `src/constants/index.js` — add an entry to the `projects` array:

```js
{
  name: "Project Name",
  subtitle: "Brief category",
  description: "What it does and key metrics...",
  tags: [{ name: "React.js" }, { name: "Node.js" }],
  image: yourProjectImage,
  source_code_link: "https://github.com/...",
  live_demo_link: "https://yourproject.com",
}
```

### Adding New Certificates

Edit the `certificates` array in `src/constants/index.js`:

```js
{ 
  name: "Certificate Name", 
  issuer: "Platform/University", 
  date: "Mon YYYY", 
  download_link: importedPdfOrNull  // null for online-only certs
}
```

---

## 🌟 Features

| Feature | Details |
|---------|---------|
| 🌑 Dark / Light Mode | System preference + manual toggle with localStorage persistence |
| 🎡 3D Tech Balls | Interactive Three.js balls with flat-icon fallback on mobile |
| 📂 Project Carousel | Accordion-style click-to-expand project viewer |
| 🏆 Certificates | Search + filter by issuer, paginated load-more, PDF downloads |
| 📊 Soft Skills | Scroll-triggered animated skill bars |
| 🌍 Contact Form | EmailJS with validation, loading state, and success feedback |
| 📱 Responsive | Fully optimized for mobile, tablet, and desktop |
| ⚡ Performance | Lazy loading, `dpr` capped, mobile 3D disabled |
| 🔍 SEO | React Helmet metadata, GA4 page view tracking |

---

## 📸 Sections

1. **Hero** — 3D computer model + animated intro text
2. **About** — Bio, photo, and service cards
3. **Experience** — Vertical timeline (Fluent Voices Club · Outlier)
4. **Tech Stack** — Filterable 3D icon balls (17 technologies)
5. **Soft Skills** — Animated proficiency bars (6 skills)
6. **Projects** — Interactive accordion carousel (4 projects)
7. **Education** — Vertical timeline (LPU · GPMS)
8. **Resume** — Two downloadable PDFs
9. **Achievements** — 4-card row with gradient borders
10. **Certificates** — 31 certificates, searchable + filterable
11. **Contact** — EmailJS form + 3D Earth globe

---

## 📦 Deployment

### Netlify (Recommended)

```bash
npm run build
# Drag & drop /dist to netlify.com/drop
# OR connect your GitHub repo for auto-deploy
```

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Cloudflare Pages

```bash
npm run build
# Connect GitHub repo in Cloudflare dashboard
# Build command: npm run build | Output: dist
```

---

## 📄 License

This project is open source under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ by [Devansh Gupta](https://github.com/Devanshrocks4)**

*Bareilly, Uttar Pradesh, India · devanshgupta52003@gmail.com*

</div>
