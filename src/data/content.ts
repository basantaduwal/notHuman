export type SpecimenVisualType =
  | 'phyllotaxis'
  | 'waveform'
  | 'vascular'
  | 'refraction'
  | 'typography'
  | 'resonance';

export interface Specimen {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  description: string;
  observations: string[];
  mediums: string[];
  year: string;
  visualType: SpecimenVisualType;
  gridSpan: 'wide' | 'narrow' | 'half';
  metrics: {
    label: string;
    value: string;
  }[];
  liveUrl: string;
  sourceUrl: string;
}

export interface LabLog {
  id: string;
  index: string;
  date: string;
  readTime: string;
  topic: string;
  title: string;
  excerpt: string;
  body: string[];
  epigraph: string;
}

/**
 * Hero artwork configuration.
 * Currently points to the attached local asset in /public/assets/aistudio/image_d322ef17.png.
 * To swap artwork, place a new file (e.g. /public/hero-figure.jpg) and update `src` below.
 */
export const HERO_ARTWORK = {
  src: '/assets/aistudio/image_d322ef17.png',
  videoSrc: '/assets/aistudio/Character_moving_and_petals_falling_d6cd415e_f90c321d.mp4',
  alt: 'Cybernetic figure dressed in a crisp silver-white tailored suit with deep crimson roses blooming organically from the head and petals drifting against a dark crimson backdrop',
  caption: 'FIGURE_01 // TAILORED CHASSIS & ROSA RUBIGINOSA',
};

export const HERO_COPY = {
  eyebrow: 'NOTHUMAN // SYNTHESIS OF CODE & BLOOM',
  headlineLines: ['Logic Wears a Suit.', 'Emotion Still Blooms.'],
  subcopy:
    'An experimental space for interactive builds, visual studies, and field notes exploring where machine precision meets organic life.',
  primaryCta: 'Explore the Archive',
  secondaryCta: 'Read Logs',
  telemetry: ['STATUS: ACTIVE', 'SYS_01 // BLOOMING', 'SCROLL TO ENTER'],
};

export const MANIFESTO_TEXT =
  'We build systems with discipline, structure, and clean logic—but refuse to strip away beauty, curiosity, and feeling. notHuman is where rigid architecture lets something wild grow through the cracks.';

export const SPECIMENS: Specimen[] = [
  {
    id: 'specimen-01',
    index: 'SPECIMEN_01',
    category: 'Generative Morphology',
    title: 'Phyllotaxis Lattice Engine',
    summary:
      'Golden-angle botanical growth solver rendered inside a deterministic spatial grid.',
    description:
      'An interactive study contrasting rigid Euclidean coordinate snapping against Fibonacci divergence angles (137.508°). As density increases, structured vectors yield to organic spiral clustering reminiscent of rose petals unfurling under tension.',
    observations: [
      'Deterministic seed ensures identical structural bones across sessions while subtle wind-noise perturbs outer petal curvature.',
      'GPU-friendly polar projection maintains 60fps across 1,400+ active nodal primitives without frame drops.',
    ],
    mediums: ['TypeScript', 'Canvas 2D', 'Polar Kinematics'],
    year: '2026',
    visualType: 'phyllotaxis',
    gridSpan: 'wide',
    metrics: [
      { label: 'Divergence Angle', value: '137.508°' },
      { label: 'Active Nodes', value: '1,440' },
      { label: 'Frame Budget', value: '16.6 ms' },
    ],
    liveUrl: '#archive',
    sourceUrl: 'https://github.com',
  },
  {
    id: 'specimen-02',
    index: 'SPECIMEN_02',
    category: 'Harmonic Interface',
    title: 'Damped Crimson Oscillations',
    summary:
      'Spring-coupled wave interference modeling emotional decay inside digital telemetry.',
    description:
      'Built to explore how mathematical damping ratios (ζ < 1) mirror human hesitation and breath. Rather than linear easing, every contour resolves through overlapping sine harmonics calibrated to acoustic cello overtones.',
    observations: [
      'Phase-shifted ribbons respond continuously to pointer velocity without abrupt discontinuities.',
      'Minimalist hairline strokes preserve contrast against obsidian-crimson surfaces.',
    ],
    mediums: ['GLSL Math', 'Spring Physics', 'SVG Paths'],
    year: '2026',
    visualType: 'waveform',
    gridSpan: 'narrow',
    metrics: [
      { label: 'Harmonic Layers', value: '07' },
      { label: 'Damping Ratio', value: '0.18 ζ' },
      { label: 'Tick Sync', value: 'RAF 60Hz' },
    ],
    liveUrl: '#archive',
    sourceUrl: 'https://github.com',
  },
  {
    id: 'specimen-03',
    index: 'SPECIMEN_03',
    category: 'Vascular Topology',
    title: 'Recursive Thorn & Circuit',
    summary:
      'Space-colonization branching algorithm bridging PCB trace routing and wild briar stems.',
    description:
      'Circuit traces demand orthogonal 45° discipline; rose stems seek light through chaotic space colonization. This specimen merges both solvers in a single graph: crisp rectilinear trunks branching into organic crimson capillaries.',
    observations: [
      'Attraction-point pruning creates balanced negative space around central focal zones.',
      'Adaptive stroke tapering encodes flow throughput from core root to terminal bloom.',
    ],
    mediums: ['Graph Theory', 'Vector Geometry', 'Web Workers'],
    year: '2026',
    visualType: 'vascular',
    gridSpan: 'narrow',
    metrics: [
      { label: 'Branch Depth', value: '12 Gen' },
      { label: 'Routing Rule', value: '45° / Organic' },
      { label: 'Pruning Pass', value: '2.4 ms' },
    ],
    liveUrl: '#archive',
    sourceUrl: 'https://github.com',
  },
  {
    id: 'specimen-04',
    index: 'SPECIMEN_04',
    category: 'Optical Shader Study',
    title: 'Velvet Caustics & Chrome',
    summary:
      'Anisotropic metallic specular reflections colliding with deep velvet subsurface scatter.',
    description:
      'Inspired by brushed silver armor and damp crimson petals. This study approximates dual-lobe BRDF shading—hard razor-sharp highlights over a soft, light-trapping burgundy base layer.',
    observations: [
      'Radial gradient meshes emulate sub-pixel velvet scatter without heavy WebGL shader compilation overhead.',
      'Interactive focal hotspot shifts luminance ratios dynamically on hover.',
    ],
    mediums: ['Radial Shaders', 'Colorimetry', 'Motion'],
    year: '2026',
    visualType: 'refraction',
    gridSpan: 'wide',
    metrics: [
      { label: 'Contrast Ratio', value: '14.2 : 1' },
      { label: 'Lobe Model', value: 'Dual BRDF' },
      { label: 'Palette Gamut', value: 'sRGB / P3' },
    ],
    liveUrl: '#archive',
    sourceUrl: 'https://github.com',
  },
  {
    id: 'specimen-05',
    index: 'SPECIMEN_05',
    category: 'Editorial Mechanics',
    title: 'Bespoke Mask Choreography',
    summary:
      'Typographic entrance system pairing high-contrast serif poise with surgical timing curves.',
    description:
      'An architectural study of typographic weight, overflow masks, and optical compensation on dark crimson grounds. Explores how cold monospace indices anchor expressive serif headlines without clutter.',
    observations: [
      'Asymmetric cubic-bezier settling removes mechanical bounce while preserving physical weight.',
      'Automatically flattens into instant opacity transitions when reduced motion is preferred.',
    ],
    mediums: ['GSAP', 'ScrollTrigger', 'Typography'],
    year: '2025',
    visualType: 'typography',
    gridSpan: 'half',
    metrics: [
      { label: 'Settle Curve', value: '0.16,1,0.3,1' },
      { label: 'Scale Range', value: '12–76 px' },
      { label: 'Font Pairing', value: '2 + 1 Mono' },
    ],
    liveUrl: '#archive',
    sourceUrl: 'https://github.com',
  },
  {
    id: 'specimen-06',
    index: 'SPECIMEN_06',
    category: 'Spatial Telemetry',
    title: 'Silent Chamber Acoustics',
    summary:
      'Concentric resonance rings translating subtle scroll velocity into architectural ripples.',
    description:
      'When a scroll engine like Lenis decelerates, kinetic energy should visibly dissipate into the room. Concentric coordinate rings expand and compress softly, acting as a quiet visual barometer of motion.',
    observations: [
      'Velocity clamping prevents erratic oscillation during rapid trackpad flicks.',
      'Zero layout-thrashing measurements; operates purely inside transform/opacity layers.',
    ],
    mediums: ['Lenis', 'Transform Layer', 'SVG Mechanics'],
    year: '2025',
    visualType: 'resonance',
    gridSpan: 'half',
    metrics: [
      { label: 'Inertia Lerp', value: '0.085' },
      { label: 'Ring Count', value: '09' },
      { label: 'Layer Type', value: 'Compositor' },
    ],
    liveUrl: '#archive',
    sourceUrl: 'https://github.com',
  },
];

export const LAB_LOGS: LabLog[] = [
  {
    id: 'log-01',
    index: 'LOG_01',
    date: '2026.11.18',
    readTime: '04 MIN READ',
    topic: 'Architecture & Aesthetics',
    title: 'Why Cold Systems Need Fragile Edges',
    excerpt:
      'On designing rigid engineering pipelines that intentionally leave room for organic unpredictability and emotional resonance.',
    epigraph:
      'Precision without vulnerability produces sterile geometry; vulnerability without structure dissolves into noise.',
    body: [
      'Most digital interfaces treat discipline and emotion as opposing poles. Engineering teams optimize for deterministic state machines, crisp grid alignment, and zero-friction throughput—and rightly so. Yet when every curve, copy line, and transition is sanded down to pure utility, the artifact loses any trace of the hands that shaped it.',
      'notHuman begins from a different premise: keep the steel chassis sharp, tailored, and unforgivingly clear, then let something wild grow directly out of the crown. In practice, that means refusing sloppy layouts or uncalibrated color palettes while investing deeply in tactile pacing, expressive serif proportions, and light that breathes.',
      'A strict 60Hz animation budget is not an enemy of warmth. When Lenis velocity feeds cleanly into ScrollTrigger progress, scroll ceases to feel like sliding a spreadsheet and starts behaving like turning thick cotton-rag pages inside a dimly lit study.',
    ],
  },
  {
    id: 'log-02',
    index: 'LOG_02',
    date: '2026.10.29',
    readTime: '05 MIN READ',
    topic: 'Motion Engineering',
    title: 'Synchronizing Lenis Inertia with Scrubbed Parallax',
    excerpt:
      'Notes on eliminating sub-pixel jitter when driving GSAP ScrollTrigger timelines from smooth wheel interpolation.',
    epigraph:
      'Smoothness is rarely about slower animations; it is almost always about eliminating competing clocks.',
    body: [
      'Whenever two animation loops update scroll coordinates independently, the eye notices a faint micro-stutter long before a profiler flags a dropped frame. Integrating Lenis with GSAP requires handing the heartbeat exclusively to gsap.ticker so Lenis raf() and ScrollTrigger.update() execute in lockstep within a single frame boundary.',
      'Equally important is knowing when to step back. A hero portrait parallax should feel architectural—scaling from 1.0 to 1.08 over the full viewport exit rather than snapping violently. Every transform remains strictly on the GPU compositor layer, leaving layout geometry untouched.',
      'Finally, honoring prefers-reduced-motion cannot be an afterthought bolted on at launch. When a visitor requests reduced motion, Lenis yields to native scroll, GSAP scrub timelines resolve immediately, and the ambient canvas holds a calm static composition.',
    ],
  },
  {
    id: 'log-03',
    index: 'LOG_03',
    date: '2026.09.14',
    readTime: '03 MIN READ',
    topic: 'Color & Optical Craft',
    title: 'Calibrating Crimson Dark Modes Without Muddy Shadows',
    excerpt:
      'Balancing obsidian-burgundy surfaces, hairline rose borders, and WCAG legibility across high-gamut displays.',
    epigraph:
      'Dark mode is not black paint; it is controlled light carving silhouettes out of deep pigment.',
    body: [
      'Saturated red on pure black quickly turns harsh or illegible, while desaturated grays erase the emotional temperature of the space. Anchoring the base canvas at #0D0204 and #1A0407 preserves a subtle chromatic warmth reminiscent of darkroom safelights and dried rose petals.',
      'To keep body prose effortless to read, primary ivory copy (#F7F2F2) is paired with warm rose-gray metadata (#C4AEB0) and hairline borders at 14% opacity. Active crimson (#FF4757) is rationed strictly for interactive focal points—hover confirmations, active indices, and primary calls to action.',
      'By separating structural surfaces with translucent glass blur rather than heavy drop shadows, cards feel suspended inside the crimson atmosphere rather than pasted on top of it.',
    ],
  },
  {
    id: 'log-04',
    index: 'LOG_04',
    date: '2026.08.02',
    readTime: '06 MIN READ',
    topic: 'Generative Studies',
    title: 'Botanical Symmetry Inside Deterministic Grids',
    excerpt:
      'Field observations from coupling golden-angle phyllotaxis math with crisp architectural coordinate ticks.',
    epigraph:
      'Nature never computes floating-point approximations, yet every spiral obeys an exact ratio.',
    body: [
      'When plotting seed distribution via Vogel’s phyllotaxis formula—theta = n * 137.508°—the resulting pattern looks unmistakably alive despite requiring four lines of trigonometry. Overlaying crisp monospace crosshairs and index coordinates frames that organic growth like a laboratory specimen.',
      'In our interactive experiments, small cursor-driven perturbations alter petal tension without breaking structural coherence. Visitors instinctively test the boundary between control and spontaneity.',
      'This tension remains the core compass of notHuman: disciplined engineering holding space for quiet wonder.',
    ],
  },
];
