# notHuman

> *Logic Wears a Suit. Emotion Still Blooms.*

An experimental web space for interactive builds, visual studies, and field notes exploring where cold synthetic precision meets raw organic life.

---

## Highlights

- **Cinematic Hero & Scroll Dive**: Full-viewport hero stage featuring an ambient non-looping character video (`poster` fallback included) with masked serif headline reveals and a pinned GSAP `ScrollTrigger` camera plunge directly into the character's head, dissolving into an obsidian blackout before revealing the archive.
- **Lenis + GSAP Synchronization**: Smooth inertial scrolling powered by `lenis` bound cleanly to `gsap.ticker` and `ScrollTrigger.update` with full lifecycle cleanup.
- **Ambient Crimson Canvas**: Lightweight 60fps HTML5 `<canvas>` rendering slow organic crimson light waves, floating dust motes, and a cursor-reactive radial bloom.
- **Interactive Specimen Archive (`01 // ARCHIVE`)**: Filterable asymmetric bento grid with side-flowing scroll choreography, cursor-tracking radial card glows, procedural SVG visual studies (`SpecimenVisual`), and animated detail drawers (`SpecimenModal`) with interactive cursor perturbation.
- **Scrubbed Thesis Manifesto (`02 // THESIS`)**: Word-by-word scroll-linked opacity reveal powered by `ScrollTrigger`.
- **Field Notes Reader (`03 // LOGS`)**: Editorial essay list with hover hairline expansion and a modal reader supporting keyboard navigation (`Esc`, `←`, `→`) without losing scroll position.
- **Terminal Footer (`04 // TERMINAL`)**: Oversized `notHuman` wordmark, channels directory, magnetic **BACK TO TOP** trigger, and custom crimson scrollbar styling.
- **Accessibility**: Full `prefers-reduced-motion` support across GSAP timelines, Motion springs, Lenis, hero video playback, and the ambient canvas.

---

## Tech Stack

- **Framework**: React 19, JavaScript (JSX), Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography**: `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`
- **Animation & Scroll**: `lenis`, `gsap` (`ScrollTrigger`), `motion` (`motion/react`)
- **Icons**: `lucide-react`

---

## Project Structure

```text
├── public/
│   └── assets/aistudio/          # Local hero video & image assets
├── src/
│   ├── components/
│   │   ├── AmbientCanvas.jsx     # Floating crimson dust motes & cursor bloom canvas
│   │   ├── ArchiveGrid.jsx       # Filterable asymmetric bento grid with side-flow scroll
│   │   ├── Footer.jsx            # Terminal sign-off, channels & magnetic back-to-top
│   │   ├── Hero.jsx              # Video hero stage & pinned head-dive choreography
│   │   ├── LabLogs.jsx           # Field notes list & modal reader
│   │   ├── MagneticButton.jsx    # Spring-physics pointer magnetic wrapper
│   │   ├── ManifestoReveal.jsx   # Scroll-scrubbed word-by-word thesis reveal
│   │   ├── Navbar.jsx            # Transparent-to-glass floating header
│   │   ├── SpecimenModal.jsx     # Interactive specimen detail drawer
│   │   └── SpecimenVisual.jsx    # Procedural vector studies for each specimen
│   ├── data/
│   │   └── content.js            # Hero media config, specimens, manifesto, and lab logs
│   ├── hooks/
│   │   └── useReducedMotion.js   # prefers-reduced-motion observer
│   ├── App.jsx                   # Lenis + GSAP ticker setup & layout assembly
│   ├── index.css                 # Tailwind theme tokens, glass utilities & crimson scrollbar
│   └── main.jsx
├── index.html
├── metadata.json
├── package.json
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
| `npm run lint` | Runs syntax & project checks (`tsc --noEmit`) |

---

## Customization

All editorial copy, hero media paths, archive specimens, and field notes live in [`src/data/content.js`](./src/data/content.js):

- **`HERO_ARTWORK`**: Update `videoSrc` and `src` (fallback/poster image) to swap hero visuals.
- **`SPECIMENS`**: Add or edit interactive archive studies and metrics.
- **`LAB_LOGS`**: Add or edit long-form essays displayed in the Field Notes reader.
