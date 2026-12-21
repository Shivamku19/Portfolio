# Shivam Kumar — Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-amshiv.vercel.app-ff8c59?style=for-the-badge&logo=vercel&logoColor=white)](https://amshiv.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Shivamku19-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Shivamku19)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-shivamku19-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/shivamku19)
[![License](https://img.shields.io/badge/License-MIT-f1eee8?style=for-the-badge)](#license)

A fast, minimalist dark-editorial developer portfolio built for **Shivam Kumar** — Full-Stack Developer & B.Tech Computer Science student at **IIIT Bhagalpur (2023–2027, CGPA 7.73 / 10)**.

**Live Website:** [amshiv.vercel.app](https://amshiv.vercel.app/)

---

## Features & Sections

- **Floating Navigation & Scroll Progress** — Auto-hiding glassmorphic navbar with active section scroll-spy (`IntersectionObserver`), smooth anchor scrolling, top scroll-progress bar, and responsive mobile drawer.
- **Hero & Coding Highlights** — Availability status pill, direct resume viewer, profile photo, social links, and a compact stats strip (`1000+` DSA problems, `1751` LeetCode max rating, `1596` CodeChef max rating, `Top 5` Hactopia Finalist).
- **About & Technical Skills** — Background overview, internship summary, and categorized skills across Languages, Web & AI, and Databases & Tools.
- **Featured Projects (2×2 Grid + Details Modal)** — Real preview thumbnails with keyboard-accessible modal dialogs showing highlights, tech stack chips, live demo links, and GitHub source links.
- **Experience, Hackathons & Education** — Full Stack Developer internship at **TIP2TRIP LLP**, hackathon achievements (**Hactopia**, **Smart India Hackathon**, **CodeChef Starters 146**), and **IIIT Bhagalpur** coursework.
- **Verified Certificates Gallery** — Filterable (`All`, `Dev`, `DSA`) grid of **5 displayed certificates** with zoomable image lightbox, PDF viewer, download links, and online verification links.
- **Contact Section** — One-click copy-to-clipboard buttons with toast notifications and a validated contact form that prepares an email draft via `mailto:`.
- **Accessibility & Performance** — Semantic HTML5, skip-to-content link, ARIA roles/labels, modal/lightbox focus return, `prefers-reduced-motion` support, priority hero image loading, and lazy-loaded screenshots.
- **SEO & Deployment Polish** — Canonical URL, Open Graph & Twitter Card meta tags, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and `vercel.json` security/caching headers.
- **Back-to-Top Control** — Floating smooth-scroll return button that appears after scrolling down the page.

---

## Featured Projects

| Project | Category | Tech Stack | Live Demo | Source |
| :--- | :--- | :--- | :--- | :--- |
| **Welth** | Fintech · AI | Next.js 16, Tailwind CSS v4, Prisma, PostgreSQL, Gemini API, Inngest, Arcjet | [mywelth.vercel.app](https://mywelth.vercel.app/) | [GitHub](https://github.com/Shivamku19/Welth) |
| **CareConnect** | Telehealth · WebRTC | Next.js 16, Clerk RBAC, Prisma, Neon Postgres, Vonage SDK, WebRTC | [mycareconnect.vercel.app](https://mycareconnect.vercel.app/) | [GitHub](https://github.com/Shivamku19/CareConnect) |
| **Thinkmate** | AI SaaS · MERN | MongoDB, Express.js, React.js, Node.js, OpenAI API, Stripe, JWT, ImageKit | [mythinkmate.vercel.app](https://mythinkmate.vercel.app/) | [GitHub](https://github.com/Shivamku19/Thinkmate) |
| **Realtime-AI-GYM Trainer** | Computer Vision · AI | Python, MediaPipe, OpenCV, Streamlit-WebRTC, Groq LLM, gTTS 2.5, SQLite | — | [GitHub](https://github.com/Shivamku19/Realtime-AI-Gym-Trainer) |

---

## Verified Certificates (Displayed)

| Certificate | Issuer | Category | Date |
| :--- | :--- | :--- | :--- |
| Graph Theory Programming Camp | AlgoUniversity | DSA | Mar 2026 |
| Software Engineer Intern | HackerRank | Dev | Feb 2026 |
| SQL (Basic) Certification | HackerRank | Dev | Jan 2026 |
| React and Redux (86%) | KnowledgeGate | Dev | Oct 2025 |
| C++ with DSA Program | Physics Wallah | DSA | Aug 2026 |

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (responsive CSS Grid/Flexbox, custom dark editorial palette `#030303` / `#ff8c59`)
- **Interactivity:** Vanilla JavaScript (`app.js`) — zero frontend framework overhead
- **Typography:** [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), [DM Sans](https://fonts.google.com/specimen/DM+Sans), and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts
- **Hosting:** [Vercel](https://vercel.com/) (static deployment, **no backend or `.env` variables required**)

---

## Project Structure

```text
Portfolio/
├── index.html                  # Main semantic markup & sections
├── index.css                   # Dark editorial theme, layout & responsive styles
├── app.js                      # Navigation, modals, filters, lightbox, clipboard & form validation
├── robots.txt                  # Search engine crawler instructions
├── sitemap.xml                 # XML sitemap for indexing
├── vercel.json                 # Security & asset cache headers for Vercel
├── assets/
│   ├── Shivam_Kumar_Resume.pdf # Resume PDF linked from navbar & hero
│   ├── images/                 # Profile photo & project preview screenshots
│   └── certificates/           # Certificate PDFs, PNGs, and thumbnail previews
├── .gitignore
└── README.md
```

---

## Running Locally

No build step or package installation is required. Clone the repository and serve it with any static server:

```bash
git clone https://github.com/Shivamku19/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Deployment (Vercel)

This portfolio is deployed directly on **Vercel** as a static site — **no database or environment variables (`.env`) are needed**.

1. Import the `Shivamku19/Portfolio` repository in [Vercel](https://vercel.com/).
2. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** empty.
3. Click **Deploy**.

Every push to the `main` branch automatically triggers a new production deployment at [amshiv.vercel.app](https://amshiv.vercel.app/).

---

## Profiles & Contact

- **Portfolio:** [amshiv.vercel.app](https://amshiv.vercel.app/)
- **GitHub:** [github.com/Shivamku19](https://github.com/Shivamku19)
- **LinkedIn:** [linkedin.com/in/shivamku19](https://linkedin.com/in/shivamku19)
- **LeetCode:** [leetcode.com/u/BOTUSER01](https://leetcode.com/u/BOTUSER01/) — `1751` Max Rating · `400+` Solved
- **CodeChef:** [codechef.com/users/bottuser](https://www.codechef.com/users/bottuser) — `1596` Max Rating · Top 20%
- **Codolio:** [codolio.com/profile/Botuser](https://codolio.com/profile/Botuser) — `1000+` DSA Problems
- **Email:** [shivamgzp612005@gmail.com](mailto:shivamgzp612005@gmail.com)

---

## License

This project is open source and available for inspiration. Please replace personal details, images, resume, and certificates if you fork it for your own portfolio.
