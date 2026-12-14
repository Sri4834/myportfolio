/* ==========================================================================
   SRI HARSHA VARDHAN — INTERACTIVE PORTFOLIO APPLICATION
   Tech Stack: React 18 + HTM + GSAP 3 + ScrollTrigger + Lenis + HTML5 Canvas
   (Strictly NO Next.js / Vue.js)
   ========================================================================== */

const { useState, useEffect, useRef, useMemo, useCallback } = React;
const html = htm.bind(React.createElement);
const FM = window.Motion || {};
const motion = FM.motion || new Proxy({}, { get: (_, tag) => tag });
const AnimatePresence = FM.AnimatePresence || (({ children }) => children);

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// Content & Canvas Protection: disable right-click, drag-save, and Ctrl/Alt/Shift shortcuts
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('dragstart', (e) => {
  if (e.target && (e.target.tagName === 'IMG' || e.target.tagName === 'CANVAS')) {
    e.preventDefault();
  }
});
document.addEventListener('keydown', (e) => {
  const tag = e.target && e.target.tagName;
  const isInput = tag === 'INPUT' || tag === 'TEXTAREA';
  if (e.key === 'F12' || e.ctrlKey || e.altKey || e.metaKey || (e.shiftKey && !isInput)) {
    e.preventDefault();
  }
});

// ============================================================================
// DATA: STUDIES, CERTIFICATIONS, TECH/INTERNSHIPS, EDITING REELS, COLOR LUTS
// ============================================================================

const STUDIES_DATA = [
  {
    id: 'btech-cse',
    badge: 'DEGREE • 2022–2026',
    title: 'B.Tech in Computer Science & Engineering',
    subtitle: 'Nadimpalli Satyanarayana Institute of Technology • CGPA 8.64',
    desc: 'Hands-on exposure to Cloud Computing, DevOps, and Full-Stack Engineering. Built scalable AWS architectures and AI-driven web systems.',
    metrics: [
      { label: 'CGPA', value: '8.64 / 10' },
      { label: 'Location', value: 'Visakhapatnam' },
      { label: 'Focus', value: 'Cloud & DevOps' },
      { label: 'Status', value: 'Final Year' }
    ],
    highlights: [
      'Core coursework in Data Structures, Algorithms, Operating Systems, Computer Networks, and DBMS.',
      'Led full-stack & AI clinical decision support research projects.',
      'Active technical creator combining software engineering with visual media production.'
    ],
    glow: 'rgba(0, 229, 255, 0.9)'
  },
  {
    id: 'intermediate',
    badge: 'HIGHER SECONDARY • 2020–2022',
    title: 'Intermediate (MPC)',
    subtitle: 'MP & EV English Medium School • 67.4%',
    desc: 'Focused on Mathematics, Physics, and Chemistry, building analytical and problem-solving foundations.',
    metrics: [
      { label: 'Score', value: '67.4%' },
      { label: 'Stream', value: 'MPC' },
      { label: 'City', value: 'Visakhapatnam' }
    ],
    highlights: [
      'Developed logical reasoning and quantitative problem-solving skills.',
      'Started experimenting with web design and video editing workflows.'
    ],
    glow: 'rgba(255, 46, 76, 0.9)'
  },
  {
    id: 'ssc',
    badge: 'SECONDARY • 2018–2020',
    title: 'SSC (10th Standard)',
    subtitle: 'Sri Chaitanya Techno School • 82.8%',
    desc: 'Completed secondary education with distinction in STEM subjects and early computer fundamentals.',
    metrics: [
      { label: 'Score', value: '82.8%' },
      { label: 'Board', value: 'SSC' },
      { label: 'City', value: 'Visakhapatnam' }
    ],
    highlights: [
      'Strong academic foundation across Mathematics and Sciences.'
    ],
    glow: 'rgba(0, 255, 163, 0.9)'
  },
  {
    id: 'cert-aws',
    badge: 'CERTIFICATION • edX',
    title: 'AWS Cloud Technical Essentials',
    subtitle: 'Amazon Web Services / edX Verified',
    desc: 'Hands-on exposure to EC2, S3, VPC, IAM, RDS, and cloud-native security.',
    metrics: [
      { label: 'Issuer', value: 'edX / AWS' },
      { label: 'Domain', value: 'Cloud Infra' },
      { label: 'Services', value: 'EC2, S3, RDS' },
      { label: 'Level', value: 'Technical' }
    ],
    highlights: [
      'Configured secure VPC subnets, IAM least-privilege policies, and scalable compute.',
      'Applied directly during APSSDC Cloud & DevOps Internship.'
    ],
    glow: 'rgba(255, 123, 59, 0.9)'
  },
  {
    id: 'cert-adobe',
    badge: 'POST-PRODUCTION • SUITE',
    title: 'Adobe Premiere Pro & After Effects',
    subtitle: 'VFX • Speed Ramps • 4K Color Corrections',
    desc: 'High-retention editing workflows, optical flow speed-ramping, rotoscoping, and AI upscaling with Topaz Video AI.',
    metrics: [
      { label: 'NLE', value: 'Premiere Pro' },
      { label: 'VFX', value: 'After Effects' },
      { label: 'AI Upscale', value: 'Topaz Video AI' },
      { label: 'Output', value: '4K 60FPS' }
    ],
    highlights: [
      'Frame-accurate beat-sync cuts, custom transitions, and cinematic 4K color grading.',
      'AI de-noising, motion interpolation, and 4K restoration using Topaz Video AI.'
    ],
    glow: 'rgba(0, 229, 255, 0.9)'
  },
  {
    id: 'cert-ibm',
    badge: 'CERTIFICATION • IBM',
    title: 'AI Fundamentals',
    subtitle: 'IBM SkillsBuild',
    desc: 'Applied machine learning concepts, neural networks, computer vision, and ethical AI deployment.',
    metrics: [
      { label: 'Issuer', value: 'IBM SkillsBuild' },
      { label: 'Domain', value: 'Applied AI' },
      { label: 'Models', value: 'CNN / Boosting' },
      { label: 'Status', value: 'Verified' }
    ],
    highlights: [
      'Machine learning pipelines, model evaluation, and real-world inference.',
      'Applied to Hepa Cardio-Fusion clinical decision support.'
    ],
    glow: 'rgba(139, 92, 246, 0.9)'
  },
  {
    id: 'cert-topaz',
    badge: 'AI VIDEO • ENHANCEMENT',
    title: 'Topaz Video AI & 4K Mastering',
    subtitle: 'Upscaling • Frame Interpolation • Denoise',
    desc: 'Neural-network 4K upscaling, Artemis/Proteus restoration, and Chronos 60FPS optical frame interpolation.',
    metrics: [
      { label: 'Engine', value: 'Topaz Video AI' },
      { label: 'Resolution', value: '4K UHD' },
      { label: 'Frame Rate', value: '60 / 120 FPS' },
      { label: 'Grade', value: '10-Bit Color' }
    ],
    highlights: [
      'Crisp detail recovery and grain-free 4K delivery for client reels and cinema edits.',
      'Paired with Adobe Premiere Pro & After Effects finishing pipelines.'
    ],
    glow: 'rgba(255, 46, 76, 0.9)'
  }
];

const TECH_CAREER_DATA = [
  {
    id: 'intern-apssdc',
    badge: 'INTERNSHIP • APR–JUN 2025',
    title: 'Cloud & DevOps Intern',
    subtitle: 'APSSDC • Visakhapatnam',
    desc: 'Architected and hosted responsive web applications on AWS Free-Tier using EC2, S3, Aurora RDS, and VPC.',
    metrics: [
      { label: 'Org', value: 'APSSDC' },
      { label: 'Stack', value: 'AWS / VPC' },
      { label: 'Database', value: 'Aurora RDS' },
      { label: 'Duration', value: '3 Months' }
    ],
    highlights: [
      'Provisioned EC2 instances, S3 static/media buckets, and isolated VPC networks.',
      'Configured cloud-to-app service connections for high-availability web deployments.',
      'Automated deployment hygiene and resource monitoring.'
    ],
    glow: 'rgba(255, 123, 59, 0.9)'
  },
  {
    id: 'intern-demy',
    badge: 'INTERNSHIP • JUN–JUL 2024',
    title: 'JavaScript Intern',
    subtitle: 'Demy Software Solutions • Visakhapatnam',
    desc: 'Built modular interactive UI components, optimized DOM manipulation, and engineered event-driven web apps.',
    metrics: [
      { label: 'Company', value: 'Demy Software' },
      { label: 'Core', value: 'ES6+ / DOM' },
      { label: 'UI', value: 'Components' },
      { label: 'Duration', value: '2 Months' }
    ],
    highlights: [
      'Engineered reusable JavaScript interface components with clean state management.',
      'Enhanced DOM performance and responsive event handling across viewports.',
      'Collaborated in agile sprint cycles on production web features.'
    ],
    glow: 'rgba(0, 229, 255, 0.9)'
  },
  {
    id: 'proj-hepa',
    badge: 'AI PROJECT • 01',
    title: 'Hepa Cardio-Fusion',
    subtitle: 'AI Clinical Decision Support System',
    desc: 'Multi-modal diagnostic platform combining EfficientNet-B0 and XGBoost for cardiac and hepatic risk analysis.',
    metrics: [
      { label: 'Frontend', value: 'JavaScript' },
      { label: 'Backend', value: 'Flask API' },
      { label: 'Vision', value: 'EfficientNet-B0' },
      { label: 'Tabular', value: 'XGBoost' }
    ],
    highlights: [
      'Fuses medical imaging features with clinical biomarkers for high-accuracy triage.',
      'Clean web dashboard for clinicians to inspect confidence scores and explanations.'
    ],
    glow: 'rgba(0, 255, 163, 0.9)'
  },
  {
    id: 'proj-clickguard',
    badge: 'SECURITY PROJECT • 02',
    title: 'Click Guard AI',
    subtitle: 'Real-Time Anti-Phishing Chrome Extension',
    desc: 'AI-powered browser security extension that inspects URLs and page heuristics in real time to block phishing.',
    metrics: [
      { label: 'Platform', value: 'Chrome Ext' },
      { label: 'Language', value: 'JavaScript' },
      { label: 'Engine', value: 'AI Heuristics' },
      { label: 'Domain', value: 'Web Security' }
    ],
    highlights: [
      'Detects homograph attacks, suspicious redirects, and credential-harvesting forms.',
      'Zero-latency URL scoring before page interaction.'
    ],
    glow: 'rgba(255, 46, 76, 0.9)'
  },
  {
    id: 'stack-cloud-sec',
    badge: 'INFRASTRUCTURE • AWS',
    title: 'AWS VPC & Security Lab',
    subtitle: 'EC2 • S3 • Aurora RDS • IAM Hardening',
    desc: 'Designed multi-tier cloud topologies with private/public subnets, security groups, and least-privilege IAM roles.',
    metrics: [
      { label: 'Compute', value: 'AWS EC2' },
      { label: 'Storage', value: 'S3 Buckets' },
      { label: 'Network', value: 'VPC / Subnets' },
      { label: 'Security', value: 'IAM Policies' }
    ],
    highlights: [
      'Isolated database tiers in private VPC subnets with controlled ingress rules.',
      'Deployed static and dynamic web apps on AWS free-tier infrastructure.'
    ],
    glow: 'rgba(139, 92, 246, 0.9)'
  },
  {
    id: 'stack-frontend',
    badge: 'ENGINEERING • FRONTEND',
    title: 'Interactive Web & UI',
    subtitle: 'JavaScript • GSAP • Framer Motion • Canvas',
    desc: 'Building fluid, GPU-conscious web interfaces combining modern state architecture with custom 2D/3D motion.',
    metrics: [
      { label: 'Core', value: 'JavaScript' },
      { label: 'Motion', value: 'GSAP / Framer' },
      { label: 'Markup', value: 'HTML5 / CSS3' },
      { label: 'Data', value: 'Java / SQL' }
    ],
    highlights: [
      'Smooth scroll-triggered choreography and responsive component design.',
      'Clean modular JavaScript architecture with zero unnecessary bloat.'
    ],
    glow: 'rgba(0, 229, 255, 0.9)'
  }
];

const EDITING_REELS_DATA = [
  {
    id: 'edit-what-is-this',
    badge: 'EDIT 01 • EXPERIMENTAL CUT',
    title: 'Rhythmic Experimental Cut',
    subtitle: 'Adobe Premiere Pro • Pacing & Flow',
    desc: 'Fast-paced rhythmic edit showcasing tight audio-visual pacing, clean cuts, and atmospheric grading.',
    fps: '60 FPS',
    software: 'Adobe Premiere Pro + After Effects',
    duration: '5.97 MB',
    codec: 'MP4 H.264',
    videoSrc: './assets/edits/what-is-this-edit.mp4',
    notes: 'Beat-synced experimental sequence with frame-accurate cuts and atmospheric color finish.'
  },
  {
    id: 'edit-doctor',
    badge: 'EDIT 02 • VELOCITY & SYNC',
    title: 'Doctor — Velocity & Beat Sync',
    subtitle: 'Adobe After Effects • Time Remapping',
    desc: 'High-impact velocity edit with crisp beat drops, optical flow transitions, and 4K color polish.',
    fps: '60 FPS',
    software: 'Adobe After Effects + Premiere Pro',
    duration: '6.59 MB',
    codec: 'MP4 H.264',
    videoSrc: './assets/edits/doctor-edit.mp4',
    notes: 'Precision velocity curves, directional motion blur, and layered SFX transients.'
  },
  {
    id: 'edit-hi-nanna',
    badge: 'EDIT 03 • NARRATIVE CUT',
    title: 'Hi Nanna — Emotional Narrative',
    subtitle: 'Storytelling • Color & Sound Design',
    desc: 'Story-driven edit blending dialogue pacing, ambient sound design, and warm filmic color corrections.',
    fps: '60 FPS',
    software: 'Adobe Premiere Pro + Topaz Video AI',
    duration: '18.05 MB',
    codec: 'MP4 H.264',
    videoSrc: './assets/edits/hi-nanna-final.mp4',
    notes: 'Narrative master enhanced with Topaz Video AI for crisp detail and smooth motion.'
  },
  {
    id: 'edit-meiyazhagan',
    badge: 'EDIT 04 • FILMIC TRIBUTE',
    title: 'Meiyazhagan — Filmic Tribute',
    subtitle: 'J/L Audio Cuts • 4K Color Grading',
    desc: 'Warm nostalgic storytelling edit with seamless J/L audio cuts and custom 4K color grading.',
    fps: '60 FPS',
    software: 'Adobe Premiere Pro + Topaz Video AI',
    duration: '22.47 MB',
    codec: 'MP4 H.264',
    videoSrc: './assets/edits/meiyazhagan-final.mp4',
    notes: 'Soft nostalgic film emulation paired with seamless dialogue and score transitions.'
  },
  {
    id: 'edit-restarted',
    badge: 'EDIT 05 • VFX & UPSCALE',
    title: 'ProRes 422 — VFX & Upscale Cut',
    subtitle: 'ProRes Pipeline • Topaz Video AI',
    desc: 'High-bitrate finishing showcase featuring smooth transitions, clean composites, and crisp 4K sharpness.',
    fps: '60 FPS',
    software: 'Adobe After Effects + Topaz Video AI',
    duration: '30.74 MB',
    codec: 'ProRes -> MP4',
    videoSrc: './assets/edits/restarted-prores.mp4',
    notes: 'Mastered from a ProRes 422 LT finishing pipeline with Topaz AI detail restoration.'
  },
  {
    id: 'edit-alias-rukmini',
    badge: 'EDIT 06 • SIGNATURE REEL',
    title: 'Alias Rukmini — Signature Edit',
    subtitle: 'After Effects • 4K Color & VFX',
    desc: 'Signature showcase combining dynamic camera motion, custom 4K color corrections, and beat-locked VFX.',
    fps: '60 FPS',
    software: 'Adobe After Effects + Premiere Pro',
    duration: '48.81 MB',
    codec: 'MP4 H.264',
    videoSrc: './assets/edits/alias-rukmini.mp4',
    notes: 'Full post-production showcase with custom transitions, VFX, and 4K color grading.'
  }
];

const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  INR: { symbol: '₹', rate: 84, label: 'INR (₹)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' }
};

function formatPrice(usd, currency) {
  const cfg = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const val = Math.round(usd * cfg.rate);
  return `${cfg.symbol}${val}`;
}

const COLOR_GRADES_DATA = [
  {
    id: 'cc-clear',
    code: 'CC-01',
    name: 'CLEAR CC',
    tag: 'Sharp / Clean',
    priceUsd: 8,
    fileSize: '147.6 KB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.18) brightness(1.06) saturate(1.10)',
    bgGradient: 'linear-gradient(135deg, #0f172a 0%, #38bdf8 55%, #f8fafc 100%)',
    desc: 'Ultra-crisp clarity and clean highlight lift that removes haze while preserving natural skin and armor detail.'
  },
  {
    id: 'cc-crystal',
    code: 'CC-02',
    name: 'CRYSTAL CC',
    tag: 'Ice / Sharpness',
    priceUsd: 12,
    fileSize: '551.7 KB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.28) saturate(1.15) hue-rotate(8deg) brightness(1.03)',
    bgGradient: 'linear-gradient(135deg, #082f49 0%, #06b6d4 50%, #e0f2fe 100%)',
    desc: 'Crystalline micro-contrast with cool sapphire highlights and razor-sharp midtone separation.'
  },
  {
    id: 'cc-glow',
    code: 'CC-03',
    name: 'GLOW CC',
    tag: 'Halation / Bloom',
    priceUsd: 10,
    fileSize: '325.4 KB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.16) saturate(1.26) brightness(1.08) drop-shadow(0 0 8px rgba(255, 160, 120, 0.35))',
    bgGradient: 'linear-gradient(135deg, #2e1065 0%, #ec4899 52%, #fde68a 100%)',
    desc: 'Dreamy highlight bloom and neon radiance designed for high-energy velocity and anime/hero edits.'
  },
  {
    id: 'cc-gold',
    code: 'CC-04',
    name: 'GOLD CC',
    tag: 'Luxury / Warm',
    priceUsd: 15,
    fileSize: '1.10 MB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.24) saturate(1.30) sepia(0.28) brightness(1.04)',
    bgGradient: 'linear-gradient(135deg, #451a03 0%, #d97706 50%, #fef08a 100%)',
    desc: 'Rich golden-hour warmth with metallic amber highlights and deep cinematic shadow density.'
  },
  {
    id: 'cc-nightish',
    code: 'CC-05',
    name: 'NIGHTISH CC',
    tag: 'Dark / Moody',
    priceUsd: 12,
    fileSize: '576.1 KB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.34) saturate(0.88) hue-rotate(-14deg) brightness(0.84)',
    bgGradient: 'linear-gradient(135deg, #020617 0%, #1e1b4b 55%, #dc2626 100%)',
    desc: 'Deep nocturnal atmosphere with crushed obsidian shadows and moody crimson-indigo night tones.'
  },
  {
    id: 'cc-perfect',
    code: 'CC-06',
    name: 'PERFECT CC',
    tag: 'Balanced / Cinema',
    priceUsd: 10,
    fileSize: '186.4 KB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.22) saturate(1.18) brightness(1.01)',
    bgGradient: 'linear-gradient(135deg, #18181b 0%, #ef4444 50%, #38bdf8 100%)',
    desc: 'All-round balanced theatrical grade with punchy blacks, clean whites, and vibrant color accuracy.'
  },
  {
    id: 'cc-quality-2',
    code: 'CC-07',
    name: 'QUALITY CC (2)',
    tag: '4K Mastering',
    priceUsd: 11,
    fileSize: '295.8 KB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.26) saturate(1.20) brightness(1.02)',
    bgGradient: 'linear-gradient(135deg, #09090b 0%, #7c3aed 50%, #22d3ee 100%)',
    desc: 'Enhanced detail pass tuned for 4K Topaz upscaled reels with crisp edge contrast and clean chroma.'
  },
  {
    id: 'cc-quality',
    code: 'CC-08',
    name: 'QUALITY CC',
    tag: 'Clean / Sharp',
    priceUsd: 9,
    fileSize: '132.6 KB',
    format: '.FFX Preset',
    app: 'Adobe After Effects',
    modified: '29 Jan 2025',
    filterCss: 'contrast(1.20) saturate(1.14) brightness(1.03)',
    bgGradient: 'linear-gradient(135deg, #111827 0%, #10b981 55%, #ecfdf5 100%)',
    desc: 'Lightweight everyday quality booster adding crisp contrast and natural vibrancy without crushing blacks.'
  }
];

// ============================================================================
// COMPONENT 1: INTERACTIVE MATRIX & CLICK-RIPPLE CANVAS (IMAGE 4 & 5 STYLE)
// ============================================================================

function MatrixCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const cellW = 24;
    const cellH = 28;
    let cols = 0;
    let rows = 0;
    let grid = [];
    let ripples = [];
    let mouse = { x: -9999, y: -9999, active: false };
    let animId = null;
    let frame = 0;
    let lastTime = 0;

    function buildGrid() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      cols = Math.ceil(window.innerWidth / cellW) + 1;
      rows = Math.ceil(window.innerHeight / cellH) + 1;
      grid = new Array(cols * rows);
      for (let i = 0; i < grid.length; i++) {
        grid[i] = {
          ch: chars[(Math.random() * chars.length) | 0],
          baseAlpha: 0.03 + Math.random() * 0.06,
          phase: Math.random() * Math.PI * 2
        };
      }
    }

    buildGrid();
    window.addEventListener('resize', buildGrid);

    let spotlightEl = null;
    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      if (!spotlightEl) spotlightEl = document.querySelector('.mouse-spotlight-overlay');
      if (spotlightEl) {
        spotlightEl.style.setProperty('--spot-x', `${e.clientX}px`);
        spotlightEl.style.setProperty('--spot-y', `${e.clientY}px`);
      }

      // Only update the single hovered .glow-card to avoid layout thrashing
      const hoveredCard = e.target && e.target.closest ? e.target.closest('.glow-card') : null;
      if (hoveredCard) {
        const rect = hoveredCard.getBoundingClientRect();
        hoveredCard.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        hoveredCard.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      }
    };

    const onCanvasClick = (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: 190,
        speed: 6.5,
        strength: 1
      });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    canvas.addEventListener('click', onCanvasClick);

    function render(now) {
      animId = requestAnimationFrame(render);
      // Throttle matrix canvas (~24fps) so compositor wheel scrolling stays 100% buttery
      if (now - lastTime < 42) return;
      lastTime = now;
      frame++;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';

      // Advance ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        ripples[r].radius += ripples[r].speed;
        ripples[r].strength = 1 - ripples[r].radius / ripples[r].maxRadius;
        if (ripples[r].radius >= ripples[r].maxRadius) {
          ripples.splice(r, 1);
        }
      }

      const spotRadius = 120;

      for (let row = 0; row < rows; row++) {
        const y = row * cellH + cellH * 0.5;
        // Subtle top-down crimson tint factor like Image 4 & 5
        const topFactor = Math.max(0, 1 - y / (window.innerHeight * 0.65));

        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col;
          const cell = grid[idx];
          const x = col * cellW + cellW * 0.5;

          // Slowly mutate some characters for living infinite matrix feel
          if ((frame + idx) % 47 === 0 && Math.random() < 0.25) {
            cell.ch = chars[(Math.random() * chars.length) | 0];
          }

          let alpha = cell.baseAlpha + Math.sin(frame * 0.02 + cell.phase) * 0.015;
          let offsetX = 0;
          let offsetY = 0;
          let colorMix = 0; // 0 = neutral/crimson, 1 = cyan/white spotlight, 2 = ripple

          // Mouse spotlight interaction (bounding-box fast reject)
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            if (dx > -spotRadius && dx < spotRadius && dy > -spotRadius && dy < spotRadius) {
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < spotRadius) {
                const force = 1 - dist / spotRadius;
                alpha += force * 0.42;
                colorMix = force;
                if (dist > 1) {
                  offsetX = (dx / dist) * force * 6;
                  offsetY = (dy / dist) * force * 6;
                }
                if (force > 0.45 && frame % 6 === 0 && Math.random() < 0.35) {
                  cell.ch = chars[(Math.random() * chars.length) | 0];
                }
              }
            }
          }

          // Click ripple wave interaction
          let rippleBoost = 0;
          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const dx = x - rp.x;
            const dy = y - rp.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const band = Math.abs(dist - rp.radius);
            if (band < 48) {
              const wave = (1 - band / 48) * rp.strength;
              rippleBoost = Math.max(rippleBoost, wave);
              if (dist > 1) {
                offsetX += (dx / dist) * wave * 10;
                offsetY += (dy / dist) * wave * 10;
              }
              if (wave > 0.4 && Math.random() < 0.2) {
                cell.ch = chars[(Math.random() * chars.length) | 0];
              }
            }
          }

          alpha = Math.min(0.95, alpha + rippleBoost * 0.78);

          if (rippleBoost > 0.15) {
            ctx.fillStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
          } else if (colorMix > 0.2) {
            ctx.fillStyle = `rgba(255, 110, 130, ${alpha.toFixed(3)})`;
          } else if (topFactor > 0.25) {
            ctx.fillStyle = `rgba(220, 65, 80, ${(alpha * (1 + topFactor * 0.8)).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(236, 234, 226, ${alpha.toFixed(3)})`;
          }

          ctx.fillText(cell.ch, x + offsetX, y + offsetY);
        }
      }

      // Draw crisp expanding ripple rings
      for (let r = 0; r < ripples.length; r++) {
        const rp = ripples[r];
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${(rp.strength * 0.35).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('click', onCanvasClick);
    };
  }, []);

  return html`<canvas id="matrixCanvas" ref=${canvasRef} title="Click empty space for Matrix Ripple"></canvas>`;
}

// ============================================================================
// COMPONENT 2: CUTOUT STICKER PORTRAIT (SUPPORTS NoBgMyself.png + STUDIO FALLBACK)
// ============================================================================

function CutoutSticker({ className }) {
  return html`
    <img
      src="./assets/ai-me-cutout.png"
      alt="Dasari Sri Harsha Vardhan"
      className=${className}
    />
  `;
}

// ============================================================================
// COMPONENT 3: PROCEDURAL ANIMATED VIDEO PREVIEW CANVAS (EDITING CHAMBER)
// ============================================================================

function ProceduralReelCanvas({ mode, accent, isPlaying = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf = null;
    let t = Math.random() * 100;

    function draw() {
      const w = (canvas.width = canvas.offsetWidth || 320);
      const h = (canvas.height = canvas.offsetHeight || 160);
      if (isPlaying) t += 0.035;

      ctx.fillStyle = '#07070b';
      ctx.fillRect(0, 0, w, h);

      if (mode === 'ink') {
        for (let i = 0; i < 6; i++) {
          const r = ((t * 28 + i * 26) % 130) + 10;
          ctx.beginPath();
          ctx.arc(w * 0.5 + Math.sin(t + i) * 35, h * 0.5 + Math.cos(t * 0.8 + i) * 18, r, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? accent : 'rgba(236,234,226,0.45)';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      } else if (mode === 'speed') {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 14; i++) {
          const x = ((i * 36 - t * 90) % (w + 60) + (w + 60)) % (w + 60) - 30;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x - 45, h);
          ctx.stroke();
        }
      } else if (mode === 'roto') {
        ctx.strokeStyle = 'rgba(236,234,226,0.22)';
        ctx.strokeRect(w * 0.15, h * 0.15, w * 0.7, h * 0.7);
        const cx = w * 0.5 + Math.sin(t * 1.4) * 28;
        ctx.beginPath();
        ctx.arc(cx, h * 0.5, 34, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.28;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#eceae2';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (mode === 'kinetic') {
        ctx.font = '900 32px Montserrat, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#eceae2';
        const scale = 1 + Math.sin(t * 2.4) * 0.12;
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.scale(scale, scale);
        ctx.fillText('KINETIC', 0, -10);
        ctx.fillStyle = accent;
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillText('60FPS • MOTION', 0, 22);
        ctx.restore();
      } else if (mode === 'audio') {
        const bars = 24;
        const bw = (w - 40) / bars;
        for (let i = 0; i < bars; i++) {
          const bh = (Math.sin(t * 4 + i * 0.55) * 0.5 + 0.5) * (h * 0.65) + 8;
          ctx.fillStyle = i % 3 === 0 ? accent : 'rgba(236,234,226,0.55)';
          ctx.fillRect(20 + i * bw, h - 18 - bh, bw - 3, bh);
        }
      } else {
        // glitch
        for (let i = 0; i < 10; i++) {
          const y = (i * 18 + Math.sin(t * 5 + i) * 8) % h;
          ctx.fillStyle = i % 2 === 0 ? accent : '#00e5ff';
          ctx.globalAlpha = 0.45;
          ctx.fillRect(Math.sin(t * 3 + i) * 30 + 20, y, w * 0.65, 5);
        }
        ctx.globalAlpha = 1;
      }

      // Timecode overlay
      ctx.fillStyle = 'rgba(236,234,226,0.75)';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`TC 00:00:${String(Math.floor(t * 4) % 60).padStart(2, '0')}:24`, 12, 18);

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [mode, accent, isPlaying]);

  return html`<canvas ref=${canvasRef} className="video-preview-canvas"></canvas>`;
}

function VideoReelPreview({ src, isPlaying }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isPlaying]);

  return html`
    <video
      ref=${videoRef}
      src=${src}
      muted
      loop
      playsInline
      preload=${isPlaying ? 'auto' : 'none'}
      className="video-preview-canvas"
      style=${{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
    />
  `;
}

// ============================================================================
// COMPONENT 4: 3D ROTATABLE CYLINDRICAL BARREL CAROUSEL (BI-DIRECTIONAL)
// ============================================================================

function BarrelCarousel({ items, onSelectItem, renderItemBody, accentColor = 'rgba(0, 229, 255, 0.9)' }) {
  const [index, setIndex] = useState(0);
  const [dragAngle, setDragAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const stageRef = useRef(null);

  const count = items.length;
  const stepAngle = 360 / count;
  const radius = Math.max(240, Math.round((340 / 2) / Math.tan(Math.PI / count)) + 45);

  const rotateBy = useCallback((delta) => {
    setIndex((prev) => prev + delta);
  }, []);

  const normalizedActive = ((index % count) + count) % count;

  // Pointer / Touch Drag Swipe (Left & Right Bi-Directional) — page scroll does NOT rotate barrel
  const onPointerDown = (e) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    setDragAngle(0);
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startXRef.current;
    setDragAngle(dx * 0.25);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragAngle > 18) {
      rotateBy(-1);
    } else if (dragAngle < -18) {
      rotateBy(1);
    }
    setDragAngle(0);
  };

  const currentRotation = -index * stepAngle + dragAngle;

  return html`
    <div className="barrel-wrapper">
      <div className="barrel-controls-bar">
        <div className="barrel-hint">
          <i className="bx bx-rotate-right"></i>
          <span>Swipe Left / Right or Click the 2-Way Buttons to Rotate • Click Front Panel to Expand</span>
        </div>
        <div className="barrel-nav-btns">
          <button className="barrel-arrow-btn" onClick=${() => rotateBy(-1)} aria-label="Rotate Left">
            <i className="bx bx-chevron-left"></i>
          </button>
          <button className="barrel-arrow-btn" onClick=${() => rotateBy(1)} aria-label="Rotate Right">
            <i className="bx bx-chevron-right"></i>
          </button>
        </div>
      </div>

      <div
        ref=${stageRef}
        className="barrel-stage"
        onPointerDown=${onPointerDown}
        onPointerMove=${onPointerMove}
        onPointerUp=${onPointerUp}
        onPointerLeave=${onPointerUp}
      >
        <div
          className=${`barrel-cylinder ${isDragging ? 'is-dragging' : ''}`}
          style=${{ transform: `rotateY(${currentRotation}deg)` }}
        >
          ${items.map((item, i) => {
    const angle = i * stepAngle;
    const isFront = i === normalizedActive;
    return html`
              <div
                key=${item.id}
                className=${`glow-card barrel-panel ${isFront ? 'is-front' : ''}`}
                style=${{
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        opacity: isFront ? 1 : 0.45,
        '--glow-color': item.glow || accentColor
      }}
                onClick=${(e) => {
        e.stopPropagation();
        if (!isFront) {
          // Rotate directly to clicked panel
          const diff = i - normalizedActive;
          rotateBy(diff);
        } else {
          onSelectItem(item);
        }
      }}
              >
                ${renderItemBody(item, isFront)}
              </div>
            `;
  })}
        </div>
      </div>

      <div className="barrel-dots">
        ${items.map((item, i) => html`
          <button
            key=${item.id}
            className=${`barrel-dot ${i === normalizedActive ? 'active' : ''}`}
            onClick=${() => rotateBy(i - normalizedActive)}
            aria-label=${`Select ${item.title}`}
          ></button>
        `)}
      </div>
    </div>
  `;
}

// ============================================================================
// COMPONENT 5: EXPANDED MINI-PAGE MODAL (BARREL PANEL & COLOR GRADE DETAILS)
// ============================================================================

function ExpandedModal({ data, type, currency, onChangeCurrency, onClose, onRequestLut }) {
  const [splitPos, setSplitPos] = useState(50);
  const [showTech, setShowTech] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [videoRatio, setVideoRatio] = useState('16 / 9');
  const modalVideoRef = useRef(null);

  useEffect(() => {
    setIsPlaying(true);
    setIsMuted(false);
    setVideoRatio('16 / 9');
  }, [data]);

  const togglePlay = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return html`
    <${AnimatePresence}>
      ${data && html`
        <${motion.div}
          key="modal-backdrop"
          className="modal-backdrop"
          initial=${{ opacity: 0 }}
          animate=${{ opacity: 1 }}
          exit=${{ opacity: 0 }}
          transition=${{ duration: 0.22 }}
          onClick=${onClose}
        >
          <${motion.div}
            key="modal-shell"
            className="modal-shell glow-card"
            initial=${{ opacity: 0, scale: 0.92, y: 24 }}
            animate=${{ opacity: 1, scale: 1, y: 0 }}
            exit=${{ opacity: 0, scale: 0.94, y: 16 }}
            transition=${{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick=${(e) => e.stopPropagation()}
          >
        <div className="modal-header-bar">
          <div>
            <span className="mono-tag" style=${{ color: 'var(--neon-cyan)' }}>
              ${type === 'color' ? `COLOR CORRECTIONS / ${data.code}` : data.badge}
            </span>
            <h3 className="heavy-heading" style=${{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginTop: '0.35rem' }}>
              ${type === 'color' ? data.name : data.title}
            </h3>
          </div>
          <button className="modal-close-btn" onClick=${onClose} aria-label="Close">
            <i className="bx bx-x"></i>
          </button>
        </div>

        ${type === 'color' && html`
          <div>
            <!-- Interactive Before / After Comparison Slider using Real Cinema Still -->
            <div className="ba-slider-box">
              <img
                src="./assets/cc-raw-clip.jpg"
                alt="Raw Ungraded Clip"
                className="ba-layer"
                style=${{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.42) contrast(0.86) brightness(0.95)' }}
              />
              <img
                src="./assets/cc-raw-clip.jpg"
                alt=${`${data.name} Graded Preview`}
                className="ba-layer"
                style=${{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: data.filterCss,
                  clipPath: `inset(0 0 0 ${splitPos}%)`
                }}
              />

              <span className="ba-label" style=${{ left: '1rem' }}>RAW CLIP (BEFORE)</span>
              <span className="ba-label" style=${{ right: '1rem', color: 'var(--neon-emerald)' }}>GRADED (${data.name})</span>

              <div className="ba-divider" style=${{ left: `${splitPos}%` }}>
                <div className="ba-handle"><i className="bx bx-move-horizontal"></i></div>
              </div>
              <input
                type="range"
                min="5"
                max="95"
                value=${splitPos}
                onInput=${(e) => setSplitPos(Number(e.target.value))}
                className="ba-range-input"
              />
            </div>

            <p className="thin-lead" style=${{ fontSize: '1rem' }}>${data.desc}</p>

            <div className="spec-grid-4">
              <div className="spec-pill-box">
                <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>File Size</div>
                <div style=${{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.25rem' }}>${data.fileSize}</div>
              </div>
              <div className="spec-pill-box">
                <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>Format</div>
                <div style=${{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.25rem' }}>${data.format}</div>
              </div>
              <div className="spec-pill-box">
                <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>Application</div>
                <div style=${{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.25rem' }}>${data.app}</div>
              </div>
              <div className="spec-pill-box">
                <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>Modified</div>
                <div style=${{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.25rem' }}>${data.modified}</div>
              </div>
            </div>

            <div className="hero-actions-row">
              <button className="btn-pill btn-primary-cream" onClick=${() => onRequestLut(data)}>
                <i className="bx bx-credit-card"></i> Pay / Get CC (${formatPrice(data.priceUsd, currency)})
              </button>
              <select
                className="currency-select"
                value=${currency}
                onChange=${(e) => onChangeCurrency(e.target.value)}
                aria-label="Select Currency"
              >
                ${Object.entries(CURRENCY_RATES).map(([code, cfg]) => html`
                  <option key=${code} value=${code}>${cfg.label}</option>
                `)}
              </select>
            </div>
          </div>
        `}

        ${type === 'reel' && html`
          <div>
            <div
              className="video-preview-box"
              style=${{
                aspectRatio: videoRatio,
                width: 'auto',
                maxWidth: '100%',
                height: 'auto',
                maxHeight: '58vh',
                margin: '0 auto 1.25rem',
                background: '#000'
              }}
            >
              <video
                ref=${modalVideoRef}
                src=${data.videoSrc}
                autoPlay
                loop
                playsInline
                onLoadedMetadata=${(e) => {
                  const v = e.target;
                  if (v.videoWidth && v.videoHeight) {
                    setVideoRatio(`${v.videoWidth} / ${v.videoHeight}`);
                  }
                }}
                style=${{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block'
                }}
              />
              <div style=${{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', display: 'flex', gap: '0.5rem', zIndex: 5 }}>
                <button
                  className="video-play-pill"
                  style=${{ position: 'static', cursor: 'pointer' }}
                  onClick=${togglePlay}
                >
                  <i className=${`bx ${isPlaying ? 'bx-pause' : 'bx-play'}`}></i>
                  ${isPlaying ? 'PAUSE PREVIEW' : 'PLAY PREVIEW'}
                </button>
                <button
                  className="video-play-pill"
                  style=${{ position: 'static', cursor: 'pointer', padding: '0.35rem 0.65rem' }}
                  onClick=${toggleMute}
                  aria-label=${isMuted ? 'Unmute' : 'Mute'}
                  title=${isMuted ? 'Unmute Audio' : 'Mute Audio'}
                >
                  <i className=${`bx ${isMuted ? 'bx-volume-mute' : 'bx-volume-full'}`} style=${{ fontSize: '0.95rem' }}></i>
                </button>
              </div>
            </div>
            <p className="thin-lead" style=${{ fontSize: '1rem', marginBottom: '0.5rem' }}>${data.desc}</p>
            <p style=${{ fontSize: '0.9rem', color: 'var(--cream-muted)' }}>${data.notes}</p>
          </div>
        `}

        ${type === 'info' && html`
          <div>
            <p className="mono-tag" style=${{ color: 'var(--neon-crimson)', marginBottom: '0.75rem' }}>${data.subtitle}</p>
            <p className="thin-lead" style=${{ fontSize: '1.05rem', marginBottom: '1.25rem' }}>${data.desc}</p>
            <div className="spec-grid-4">
              ${data.metrics.map((m) => html`
                <div key=${m.label} className="spec-pill-box">
                  <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>${m.label}</div>
                  <div style=${{ fontWeight: 700, fontSize: '1rem', marginTop: '0.25rem' }}>${m.value}</div>
                </div>
              `)}
            </div>
            <div style=${{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '1rem' }}>
              ${data.highlights.map((h, idx) => html`
                <div key=${idx} style=${{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start', color: 'var(--cream-muted)', fontSize: '0.92rem' }}>
                  <i className="bx bx-check-circle" style=${{ color: 'var(--neon-emerald)', marginTop: '0.2rem' }}></i>
                  <span>${h}</span>
                </div>
              `)}
            </div>
          </div>
        `}
          </${motion.div}>
        </${motion.div}>
      `}
    </${AnimatePresence}>
  `;
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('HOME');
  const [modalState, setModalState] = useState({ data: null, type: null });
  const [currency, setCurrency] = useState('USD');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const lenisRef = useRef(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState({ state: 'idle', msg: '' });

  // Preloader counter: 0% -> 50%, pause 10s, then 50% -> 100% and reveal
  useEffect(() => {
    let val = 0;
    let holdTimer = null;
    let phase2Timer = null;

    const phase1Timer = setInterval(() => {
      val += 5;
      if (val >= 50) {
        setProgress(50);
        clearInterval(phase1Timer);
        holdTimer = setTimeout(() => {
          let val2 = 50;
          phase2Timer = setInterval(() => {
            val2 += 5;
            if (val2 >= 100) {
              setProgress(100);
              clearInterval(phase2Timer);
              setTimeout(() => setLoading(false), 350);
            } else {
              setProgress(val2);
            }
          }, 40);
        }, 1200);
      } else {
        setProgress(val);
      }
    }, 55);

    return () => {
      clearInterval(phase1Timer);
      clearTimeout(holdTimer);
      clearInterval(phase2Timer);
    };
  }, []);

  // Native Compositor Smooth Scrolling + Lightweight IntersectionObserver Reveals
  useEffect(() => {
    if (loading) return;
    window.scrollTo(0, 0);

    // Lightweight GPU-only scroll reveals (zero scroll-thread jank)
    const revealEls = document.querySelectorAll('.scroll-reveal');
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    // Section Breadcrumb Observer
    const sections = [
      { id: 'home', label: 'HOME' },
      { id: 'studies', label: 'STUDIES & CERTS' },
      { id: 'career', label: 'TECH & INTERNSHIPS' },
      { id: 'editing', label: 'EDITING CHAMBER' },
      { id: 'color', label: 'COLOR CORRECTIONS' },
      { id: 'contact', label: 'CONTACT' }
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match) setActiveSection(match.label);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    const onScrollTopCheck = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScrollTopCheck, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollTopCheck);
      revealObs.disconnect();
      observer.disconnect();
    };
  }, [loading]);

  const scrollToSection = (id) => {
    const map = {
      home: 'HOME',
      studies: 'STUDIES & CERTS',
      career: 'TECH & INTERNSHIPS',
      editing: 'EDITING CHAMBER',
      color: 'COLOR CORRECTIONS',
      contact: 'CONTACT'
    };
    if (map[id]) setActiveSection(map[id]);
    if (id === 'home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 12;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(y, { duration: 1.0 });
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const handleRequestLut = (lut) => {
    const formatted = formatPrice(lut.priceUsd, currency);
    setModalState({ data: null, type: null });
    setContactSubject(`CC Preset Order: ${lut.name} (${lut.code} - ${formatted})`);
    setFormState((prev) => ({
      ...prev,
      message: `Hi Sri Harsha, I would like to purchase the "${lut.name}" (${lut.code}) After Effects .ffx Color Correction preset (${formatted}).`
    }));
    setTimeout(() => scrollToSection('contact'), 150);
  };

  // Real Working Email Submission via FormSubmit.co AJAX
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setSubmitStatus({ state: 'error', msg: 'Please fill in your name, email, and message.' });
      return;
    }

    setSubmitStatus({ state: 'sending', msg: 'Transmitting message...' });
    try {
      const res = await fetch('https://formsubmit.co/ajax/sriharsha483453@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          _subject: contactSubject || `Portfolio Inquiry from ${formState.name}`,
          _template: 'table',
          _captcha: 'false',
          message: formState.message
        })
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && (result.success === 'true' || result.success === true || res.status === 200)) {
        setSubmitStatus({
          state: 'success',
          msg: 'Message delivered to sriharsha483453@gmail.com via FormSubmit! (First-time users: check your inbox once to confirm FormSubmit activation.)'
        });
        setFormState({ name: '', email: '', message: '' });
        setContactSubject('');
      } else {
        throw new Error(result.message || 'Network response was not ok');
      }
    } catch {
      setSubmitStatus({
        state: 'error',
        msg: 'Direct relay unavailable — opening your email client or use sriharsha483453@gmail.com directly.'
      });
    }
  };

  const activeModalCrumb = modalState.data
    ? modalState.type === 'color'
      ? modalState.data.name
      : modalState.data.title
    : null;

  return html`
    <div>
      <!-- Background Interactive Matrix + Atmospheric Lighting + Mouse Spotlight -->
      <${MatrixCanvas} />
      <div className="ambient-top-glow"></div>
      <div className="ambient-secondary-glow"></div>
      <div className="mouse-spotlight-overlay"></div>

      <!-- Preloader -->
      ${loading && html`
        <div className="preloader">
          <div className="preloader-text-stack">
            <div className=${`preloader-word ${progress >= 50 ? 'shifted' : ''}`}>Wanna Know About me?</div>
            <div className=${`preloader-subword ${progress >= 50 ? 'visible' : ''}`}>Come Lets meet !</div>
          </div>
          <div className="preloader-bar-wrap">
            <div
              className=${`preloader-bar-fill ${progress >= 75 ? 'is-green' : ''}`}
              style=${{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="preloader-counter">AUTHORIZING TO ENTRY // ${String(progress).padStart(3, '0')}%</div>
        </div>
      `}

      <!-- Top Floating Navigation & Live Breadcrumbs -->
      <div className="top-chrome">
        <nav className="floating-nav">
          <button className="brand-chip" onClick=${() => scrollToSection('home')}>
            <span className="nav-brand-lockup">
              <span className="nav-my-runethia">My</span>
              <span className="nav-portfolio-text">PORTFOLIO</span>
            </span>
          </button>
          <div className="nav-pills">
            ${[
      ['home', 'Home'],
      ['studies', 'Studies'],
      ['career', 'Tech'],
      ['editing', 'Editing Chamber'],
      ['color', 'Color Grades'],
      ['contact', 'Contact']
    ].map(([id, label]) => html`
              <button
                key=${id}
                className=${`nav-pill-btn ${activeSection.startsWith(label.toUpperCase().split(' ')[0]) ? 'active' : ''}`}
                onClick=${() => scrollToSection(id)}
              >
                ${label}
              </button>
            `)}
          </div>
        </nav>

        <div className="breadcrumb-bar">
          <span className="breadcrumb-item" onClick=${() => scrollToSection('home')}>PORTFOLIO</span>
          <span className="breadcrumb-sep">/</span>
          <span className=${`breadcrumb-item ${!activeModalCrumb ? 'current' : ''}`}>${activeSection}</span>
          ${activeModalCrumb && html`
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-item current">${activeModalCrumb}</span>
          `}
        </div>
      </div>

      <!-- Main Application Shell -->
      <main className="app-shell">
        <!-- ================= HERO SECTION ================= -->
        <section id="home" className="hero-section">
          <div className="container">
            <!-- Hero Split Container: Left (Filled White PORTFOLIO + Full Name) | Right (Transparent Cutout Sticker) -->
            <div className="glow-card hero-cutout-stage hero-anim">
              <div className="hero-left-block">
                <div className="hero-portfolio-wrap">
                  <span className="hero-my-runethia">My</span>
                  <div className="hero-portfolio-filled">PORTFOLIO</div>
                </div>
                <h1 className="hero-full-name">DASARI SRI HARSHA VARDHAN</h1>
              </div>

              <div className="cutout-layer-sticker">
                <${CutoutSticker} className="sticker-cutout-img" />
              </div>
            </div>

            <div className="hero-bottom-grid hero-anim">
              <div className="glow-card hero-bio-card">
                <p className="thin-lead" style=${{ fontSize: '1.05rem' }}>
                  Computer Science engineer (B.Tech CGPA 8.64) blending <strong style=${{ color: 'var(--cream)', fontWeight: 600 }}>Web Development & AWS Cloud/DevOps</strong> with high-retention <strong style=${{ color: 'var(--cream)', fontWeight: 600 }}>Adobe Premiere Pro, Adobe After Effects, Topaz Video AI & 4K Color Corrections</strong>.
                </p>
                <div className="hero-actions-row">
                  <button className="btn-pill btn-primary-cream" onClick=${() => scrollToSection('editing')}>
                    <i className="bx bx-film"></i> Enter Editing Chamber
                  </button>
                  <button className="btn-pill btn-glass" onClick=${() => scrollToSection('color')}>
                    <i className="bx bx-palette"></i> Color Corrections (3×4)
                  </button>
                  <a href="https://github.com/Sri4834" target="_blank" rel="noreferrer" className="btn-pill btn-glass">
                    <i className="bx bxl-github"></i> GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/dasari-sri-harsha-vardhan-44592022a" target="_blank" rel="noreferrer" className="btn-pill btn-glass">
                    <i className="bx bxl-linkedin"></i> LinkedIn
                  </a>
                </div>
              </div>

              <div className="glow-card hero-stats-card">
                <div className="stat-box">
                  <div className="stat-value">8.64</div>
                  <div className="stat-label">B.Tech CSE CGPA</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">8+</div>
                  <div className="stat-label">4K Color Corrections</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">2</div>
                  <div className="stat-label">Tech Internships</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">60FPS</div>
                  <div className="stat-label">Topaz AI & VFX Reels</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Kinetic Marquee -->
        <div className="marquee-strip">
          <div className="marquee-track">
            ${[...Array(2)].flatMap((_, dup) =>
      ['WEB DEVELOPMENT', 'CLOUD & DEVOPS (AWS)', 'REEL CREATOR', 'VIDEO EDITING', 'ADOBE PREMIERE PRO', 'ADOBE AFTER EFFECTS', 'TOPAZ VIDEO AI', '4K COLOR CORRECTIONS'].map((txt, idx) => html`
                <div key=${`${dup}-${idx}`} className="marquee-item">
                  <span>${txt}</span>
                  <span className="marquee-star">*</span>
                </div>
              `)
    )}
          </div>
        </div>

        <!-- ================= STUDIES & CERTIFICATIONS BARREL ================= -->
        <section id="studies" className="section-block">
          <div className="container">
            <div className="section-header-row scroll-reveal">
              <div>
                <div className="section-kicker"><i className="bx bxs-graduation"></i> 01 // Academic & Verified</div>
                <h2 className="section-big-title">STUDIES & <span className="stretched-inline">CERTS</span></h2>
              </div>
              <p className="thin-lead" style=${{ maxWidth: '420px' }}>
                Rotate the 3D barrel left or right by swiping or clicking the 2-way arrow buttons. Click the front panel to expand full academic & certification records.
              </p>
            </div>

            <div className="scroll-reveal">
              <${BarrelCarousel}
                items=${STUDIES_DATA}
                onSelectItem=${(item) => setModalState({ data: item, type: 'info' })}
                renderItemBody=${(item) => html`
                  <div>
                    <span className="barrel-panel-badge">${item.badge}</span>
                    <h3 className="barrel-panel-title">${item.title}</h3>
                    <p className="mono-tag" style=${{ color: 'var(--neon-crimson)', marginBottom: '0.65rem' }}>${item.subtitle}</p>
                    <p className="barrel-panel-desc">${item.desc}</p>
                  </div>
                  <div className="barrel-panel-footer">
                    <span>CLICK TO EXPAND</span>
                    <i className="bx bx-expand-alt" style=${{ fontSize: '1.1rem' }}></i>
                  </div>
                `}
              />
            </div>
          </div>
        </section>

        <!-- ================= TECH & INTERNSHIPS BARREL ================= -->
        <section id="career" className="section-block">
          <div className="container">
            <div className="section-header-row scroll-reveal">
              <div>
                <div className="section-kicker"><i className="bx bx-code-alt"></i> 02 // Engineering & Security</div>
                <h2 className="section-big-title">TECH & <span className="stretched-inline">WORK</span></h2>
              </div>
              <p className="thin-lead" style=${{ maxWidth: '420px' }}>
                Production internships in JavaScript & AWS Cloud/DevOps alongside AI & Web Engineering projects.
              </p>
            </div>

            <div className="scroll-reveal">
              <${BarrelCarousel}
                items=${TECH_CAREER_DATA}
                onSelectItem=${(item) => setModalState({ data: item, type: 'info' })}
                renderItemBody=${(item) => html`
                  <div>
                    <span className="barrel-panel-badge">${item.badge}</span>
                    <h3 className="barrel-panel-title">${item.title}</h3>
                    <p className="mono-tag" style=${{ color: 'var(--neon-emerald)', marginBottom: '0.65rem' }}>${item.subtitle}</p>
                    <p className="barrel-panel-desc">${item.desc}</p>
                  </div>
                  <div className="barrel-panel-footer">
                    <span>VIEW ARCHITECTURE</span>
                    <i className="bx bx-right-arrow-alt" style=${{ fontSize: '1.2rem' }}></i>
                  </div>
                `}
              />
            </div>
          </div>
        </section>

        <!-- ================= EDITING CHAMBER — VIDEO PREVIEWS BARREL ================= -->
        <section id="editing" className="section-block">
          <div className="container">
            <div className="section-header-row scroll-reveal">
              <div>
                <div className="section-kicker"><i className="bx bx-movie-play"></i> 03 // Post-Production</div>
                <h2 className="section-big-title">EDITING <span className="stretched-inline">CHAMBER</span></h2>
              </div>
              <p className="thin-lead" style=${{ maxWidth: '440px' }}>
                Interactive video previews barrel from my editing career—Adobe Premiere Pro, Adobe After Effects, Topaz Video AI, ink reveals, speed ramps, and VFX. Click any front reel to launch the Screening Room.
              </p>
            </div>

            <div className="scroll-reveal">
              <${BarrelCarousel}
                items=${EDITING_REELS_DATA}
                onSelectItem=${(item) => setModalState({ data: item, type: 'reel' })}
                renderItemBody=${(item, isFront) => html`
                  <div>
                    <div className="video-preview-box">
                      <${VideoReelPreview} src=${item.videoSrc} isPlaying=${isFront} />
                      <div className="video-play-pill">
                        <i className="bx bx-play-circle"></i> ${item.fps}
                      </div>
                    </div>
                    <h3 className="barrel-panel-title" style=${{ fontSize: '1.15rem' }}>${item.title}</h3>
                    <p className="barrel-panel-desc" style=${{ fontSize: '0.82rem' }}>${item.desc}</p>
                  </div>
                  <div className="barrel-panel-footer">
                    <span>${item.software}</span>
                    <span>OPEN REEL <i className="bx bx-play"></i></span>
                  </div>
                `}
              />
            </div>
          </div>
        </section>

        <!-- ================= COLOR CORRECTIONS: GRID  ================= -->
        <section id="color" className="section-block">
          <div className="container">
            <div className="section-header-row scroll-reveal">
              <div>
                <div className="section-kicker"><i className="bx bx-slider-alt"></i> 04 // Premium Color Grading CC</div>
                <h2 className="section-big-title">COLOR <span className="stretched-inline">CORRECTIONS</span></h2>
              </div>
              <div style=${{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.85rem' }}>
                <p className="thin-lead" style=${{ maxWidth: '440px', textAlign: 'right' }}>
                  My Cinematic Premium 4K Color Corrections (.ffx After Effects Presets). Click any card to compare Raw vs Graded and purchase.
                </p>
                <select
                  className="currency-select"
                  value=${currency}
                  onChange=${(e) => setCurrency(e.target.value)}
                  aria-label="Select Currency"
                >
                  ${Object.entries(CURRENCY_RATES).map(([code, cfg]) => html`
                    <option key=${code} value=${code}>Currency: ${cfg.label}</option>
                  `)}
                </select>
              </div>
            </div>

            <div className="color-grid-3x4">
              ${COLOR_GRADES_DATA.map((lut) => html`
                <${motion.div}
                  key=${lut.id}
                  className="glow-card color-grade-card scroll-reveal"
                  whileHover=${{ y: -6, scale: 1.015 }}
                  whileTap=${{ scale: 0.98 }}
                  transition=${{ type: 'spring', stiffness: 320, damping: 22 }}
                  onClick=${() => setModalState({ data: lut, type: 'color' })}
                >
                  <div className="color-swatch-frame">
                    <img
                      src="./assets/cc-raw-clip.jpg"
                      alt=${lut.name}
                      className="color-swatch-art"
                      style=${{ width: '100%', height: '100%', objectFit: 'cover', filter: lut.filterCss }}
                    />
                    <span className="color-grade-code">${lut.code} • ${lut.fileSize}</span>
                  </div>
                  <div className="color-card-meta">
                    <div className="color-card-title">${lut.name}</div>
                    <span className="mono-tag" style=${{ color: 'var(--neon-emerald)' }}>${formatPrice(lut.priceUsd, currency)}</span>
                  </div>
                  <div className="color-card-sub">${lut.desc}</div>
                </${motion.div}>
              `)}
            </div>
          </div>
        </section>

        <!-- ================= CONTACT ME (REALLY WORKING EMAIL) ================= -->
        <section id="contact" className="section-block">
          <div className="container">
            <div className="section-header-row scroll-reveal">
              <div>
                <div className="section-kicker"><i className="bx bx-send"></i> 05 // Direct Transmission</div>
                <h2 className="section-big-title">CONTACT <span className="stretched-inline">ME</span></h2>
              </div>
              <p className="thin-lead" style=${{ maxWidth: '420px' }}>
                Available for Full-Stack / Cloud Engineering roles, Video Editing retainers, and Custom Color Grading.
              </p>
            </div>

            <div className="contact-grid scroll-reveal">
              <div className="glow-card contact-card">
                <h3 className="heavy-heading" style=${{ fontSize: '1.75rem' }}>LET'S BUILD & CREATE</h3>
                <p className="thin-lead" style=${{ marginTop: '0.65rem' }}>
                  Send a direct email through the live form—delivered straight to my inbox.
                </p>

                <div className="contact-info-list">
                  <div className="contact-info-row">
                    <div className="contact-icon-circle"><i className="bx bx-envelope"></i></div>
                    <div>
                      <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>Direct Email</div>
                      <a href="mailto:sriharsha483453@gmail.com" style=${{ color: 'var(--cream)', textDecoration: 'none', fontWeight: 600 }}>
                        sriharsha483453@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="contact-info-row">
                    <div className="contact-icon-circle"><i className="bx bx-phone"></i></div>
                    <div>
                      <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>Phone</div>
                      <div style=${{ fontWeight: 600 }}>+91 63058 96704</div>
                    </div>
                  </div>
                  <div className="contact-info-row">
                    <div className="contact-icon-circle"><i className="bx bx-map"></i></div>
                    <div>
                      <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>Location</div>
                      <div style=${{ fontWeight: 600 }}>Visakhapatnam, India</div>
                    </div>
                  </div>
                </div>
              </div>

              <form className="glow-card contact-card form-grid" onSubmit=${handleEmailSubmit}>
                <div className="form-row-2">
                  <div className="field-group">
                    <label className="field-label">Your Name</label>
                    <input
                      type="text"
                      className="field-input"
                      placeholder="John Doe"
                      value=${formState.name}
                      onInput=${(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label">Your Email</label>
                    <input
                      type="email"
                      className="field-input"
                      placeholder="john@studio.com"
                      value=${formState.email}
                      onInput=${(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">Subject / Inquiry</label>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="Project, Editing Reel, LUT Pack, or Role"
                    value=${contactSubject}
                    onInput=${(e) => setContactSubject(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Message</label>
                  <textarea
                    rows="4"
                    className="field-input"
                    placeholder="Tell me about your project or timeline..."
                    value=${formState.message}
                    onInput=${(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                  ></textarea>
                </div>

                ${submitStatus.state !== 'idle' && html`
                  <div className=${`status-banner ${submitStatus.state === 'error' ? 'error' : 'success'}`}>
                    <i className=${`bx ${submitStatus.state === 'error' ? 'bx-error-circle' : 'bx-check-circle'}`}></i>
                    <span>${submitStatus.msg}</span>
                  </div>
                `}

                <div className="hero-actions-row">
                  <button type="submit" className="btn-pill btn-primary-cream" disabled=${submitStatus.state === 'sending'}>
                    <i className="bx bx-paper-plane"></i>
                    ${submitStatus.state === 'sending' ? 'Sending...' : 'Send Real Email'}
                  </button>
                  <a
                    href=${`mailto:sriharsha483453@gmail.com?subject=${encodeURIComponent(contactSubject || 'Portfolio Inquiry')}&body=${encodeURIComponent(formState.message)}`}
                    className="btn-pill btn-glass"
                  >
                    <i className="bx bx-envelope-open"></i> Open Outlook (App)
                  </a>
                  <a
                    href=${`https://outlook.live.com/mail/0/deeplink/compose?to=sriharsha483453@gmail.com&subject=${encodeURIComponent(contactSubject || 'Portfolio Inquiry')}&body=${encodeURIComponent(formState.message)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill btn-glass"
                  >
                    <i className="bx bxl-microsoft"></i> Outlook Web
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer className="site-footer">
          <div className="container footer-inner">
            <div className="stretched-display" style=${{ fontSize: '2.2rem' }}>DASARI SRI HARSHA VARDHAN</div>
            <div className="mono-tag" style=${{ color: 'var(--cream-muted)' }}>
               © 2026 All rights reserved to only me 
            </div>
          </div>
        </footer>   
      </main>               

      <!-- Expanded Mini-Page / Modal -->
      <${ExpandedModal}
        data=${modalState.data}
        type=${modalState.type}
        currency=${currency}
        onChangeCurrency=${setCurrency}
        onClose=${() => setModalState({ data: null, type: null })}
        onRequestLut=${handleRequestLut}
      />

      <!-- Scroll To Top Square Button -->
      ${showScrollTop && html`
        <button
          className="scroll-top-btn"
          onClick=${() => scrollToSection('home')}
          aria-label="Scroll to top"
          title="Back to Top"
        >
          <i className="bx bx-up-arrow-alt"></i>
        </button>
      `}
    </div>
  `;
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
