# Ishika Bhagat — Portfolio

Personal portfolio of **Ishika Bhagat**, Software Development Engineer (Backend, Full Stack & AI Engineering).

Live sections: kinetic hero with multi-agent runtime terminal, skills matrix, detailed professional experience (CodeWinglet, Webledger), five expandable engineering case studies, an interactive hierarchical multi-agent orchestration diagram (Master → Supervisor → specialised agents with task-based model routing), education, a winding travel-route map, and contact.

Built strictly from Ishika's resume — no invented metrics or links.

## Tech Stack

- React 19 (Create React App + craco)
- Tailwind CSS
- framer-motion (scroll reveals, kinetic hero, micro-interactions)
- lenis (smooth momentum scrolling)
- react-fast-marquee (editorial ticker)
- lucide-react (icons), sonner (toasts)

## Getting Started

```bash
yarn install
yarn start          # dev server on http://localhost:3000
yarn build          # production build
```

No backend required — the site is fully static; all content lives in `src/data/portfolio.js`.

The resume PDF and headshot are loaded from Emergent's asset CDN (URLs in `src/data/portfolio.js`); replace `PROFILE.resumeUrl` / `PROFILE.photoUrl` with your own hosted files if forking.

## Structure

```
public/            index.html (SEO, fonts, favicon) + favicon.svg
src/
├── App.js         App shell: lenis init, error boundary, section order
├── data/portfolio.js   Single source of truth: profile, skills, experience,
│                        case studies, agent tree, education, journey stops
├── lib/scroll.js  Lenis-aware smooth anchor scrolling
└── components/    Navbar, Hero, EditorialTicker, About, Skills, Experience,
                   CaseStudies, MultiAgentArchitecture, Education,
                   TravelJourney, Contact, Footer, Logo, Reveal
```

## Design System

- Background `#F8F7F4` (warm bone) · Ink `#141311` · Single accent: electric blue `#0066FF`
- Type: Syne (display) · Cormorant Garamond (editorial italics) · Plus Jakarta Sans (body) · IBM Plex Mono (technical labels)
- Blueprint grid textures, masked line reveals, `prefers-reduced-motion` respected

## Contact

- Email: ishikabhagat746@gmail.com
- LinkedIn: https://www.linkedin.com/in/ishika-bhagat-/
- GitHub: https://github.com/IshikaBhagat
