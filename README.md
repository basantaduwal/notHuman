# notHuman

> *Logic Wears a Suit. Emotion Still Blooms.*

**Live Site:** [not-human10.vercel.app](https://not-human10.vercel.app)

An experimental web space for interactive builds, visual studies, and field notes exploring where cold synthetic precision meets raw organic life.

---

## Highlights

- **Cinematic Hero & Scroll Dive**: Full-viewport hero stage featuring an ambient non-looping character video (`poster` fallback included) with masked serif headline reveals and a pinned GSAP `ScrollTrigger` camera plunge into the character's head, dissolving into an obsidian blackout before revealing the archive.
- **Lenis + GSAP Synchronization**: Silky-smooth inertial scrolling powered by `lenis/react` synchronized directly to `gsap.ticker` and `ScrollTrigger.update`, paired with `1:1` scroll scrubbing (`scrub: true`) and GPU-accelerated transforms.
- **Ambient Particle Field & Cursor Halo**: Lightweight HTML5 `<canvas>` rendering drifting crimson, rose, and ivory dust particles alongside a GPU-composited faint crimson glow that glides around the cursor across every section.
- **Interactive Specimen Archive (`01 // ARCHIVE`)**: Filterable asymmetric bento grid with side-flowing scroll entrances, CSS-variable pointer border/radial highlights, procedural SVG visual studies (`SpecimenVisual`), and animated detail drawers (`SpecimenModal`) with interactive cursor perturbation.
- **Scrubbed Thesis Manifesto (`02 // THESIS`)**: Word-by-word scroll-linked opacity reveal powered by `ScrollTrigger`.
- **Field Notes Reader (`03 // LOGS`)**: Editorial essay list with hover hairline expansion and a modal reader supporting keyboard navigation (`Esc`, `←`, `→`) without losing scroll position.
- **Terminal Footer (`04 // TERMINAL`)**: Oversized `notHuman` wordmark, channels directory, magnetic **BACK TO TOP** trigger, and custom crimson scrollbar styling.
- **Accessibility**: Full `prefers-reduced-motion` support across GSAP timelines, Motion springs, Lenis, hero video playback, the ambient particle field, and the cursor glow.

---

## Tech Stack

- **Framework**: React 19, JavaScript (JSX), Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography**: `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`
- **Animation & Scroll**: `lenis`, `gsap` (`ScrollTrigger`), `motion` (`motion/react`)
- **Icons**: `lucide-react`
- **Hosting**: Vercel ([not-human10.vercel.app](https://not-human10.vercel.app))

---

## Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── hero.mp4              # Hero ambient character video
│   │   └── hero-poster.png       # Hero poster & reduced-motion fallback
│   └── favicon.svg               # Custom geometric rose favicon
├── src/
│   ├── components/
│   │   ├── AmbientCanvas.jsx     # Floating particle field & GPU cursor halo
│   │   ├── ArchiveGrid.jsx       # Filterable bento grid with side-flow scroll
│   │   ├── Footer.jsx            # Terminal sign-off, channels & back-to-top
│   │   ├── Hero.jsx              # Video hero stage & pinned head-dive choreography
│   │   ├── LabLogs.jsx           # Field notes list & modal reader
│   │   ├── MagneticButton.jsx    # Spring-physics pointer magnetic wrapper
│   │   ├── ManifestoReveal.jsx   # Scroll-scrubbed word-by-word thesis reveal
│   │   ├── Navbar.jsx            # Transparent-to-glass floating header
│   │   ├── SpecimenModal.jsx     # Interactive specimen detail drawer
│   │   └── SpecimenVisual.jsx    # Procedural vector studies for each specimen
│   ├── data/
│   │   └── content.js            # Hero media config, specimens, manifesto, and logs
│   ├── hooks/
│   │   └── useReducedMotion.js   # prefers-reduced-motion observer
│   ├── App.jsx                   # Lenis + GSAP ticker setup & layout assembly
│   ├── index.css                 # Tailwind theme tokens, surface styles & scrollbar
│   └── main.jsx
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js 18+

### Installation & Development

```bash
# Install dependencies
npm install

# Start the development server on port 3000
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on `http://localhost:3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs static project checks (`tsc --noEmit`) |

---

## Customization

All editorial copy, hero media paths, archive specimens, and field notes live in [`src/data/content.js`](./src/data/content.js):

- **`HERO_ARTWORK`**: Update `videoSrc` and `src` (poster/fallback image) to swap hero visuals.
- **`SPECIMENS`**: Add or edit interactive archive studies and metrics.
- **`LAB_LOGS`**: Add or edit long-form essays displayed in the Field Notes reader.
