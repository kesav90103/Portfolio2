# Chennakesava Naidu Bandaru — Portfolio

Personal portfolio site for Chennakesava Naidu Bandaru, a Computer Engineering student and backend developer based in Kakinada, India.

Built with React 19, Vite, TypeScript, Tailwind CSS and Framer Motion. Warm editorial palette, serif/mono typography, light and dark themes, and no runtime dependencies beyond the ones listed below.

## Features

- Single-page layout: hero, about, projects, skills, education, contact
- SLMS case study modal with the full screenshot gallery
- Project filtering and animated section reveals
- Dark mode with flash-free theme initialization
- Responsive navigation with active-section tracking
- Accessible, validated contact form (opens the visitor's mail client)

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 19, TypeScript, Tailwind CSS 3, Framer Motion, lucide-react |
| Build | Vite 6 |
| Hosting | Vercel |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # strict TypeScript check + production build
npm run preview  # serve the production build
```

## Structure

```
src/
  components/   # Sections, nav, project card/modal, portrait frame
  data/         # Profile, projects, skills, education
  hooks/        # Theme + active-section helpers
public/
  images/slms/  # SLMS screenshots used in the case study
  resume.pdf    # Downloadable resume
```

## Deploy

The site is a static Vite build and deploys to Vercel with no configuration: import the repo, keep the default build command (`npm run build`) and output directory (`dist`).

## Links

- GitHub: [kesav90103](https://github.com/kesav90103)
- LinkedIn: [Chennakesava Naidu Bandaru](https://www.linkedin.com/in/chennakesava-naidu-bandaru-aa9226317)
- Email: [kesav90103@gmail.com](mailto:kesav90103@gmail.com)
