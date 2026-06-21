// Single source of truth for the CV content.
// Keep this in sync with Curriculum_Vitae.tex (the print/ATS PDF).

export const profile = {
  name: 'Thanuka Sehasna Perera',
  role: 'Software Engineer · Backend, Systems & Developer Tooling',
  location: 'Colombo, Sri Lanka',
  email: 'thanukasehasnaperera@gmail.com',
  phone: '+94 72 531 4811',
  summary:
    'Computer Science undergraduate and prolific open-source builder who ships across the stack: cloud-native backends, systems-level tooling, and on-device AI. Author of a PyPI-published CLI and a public portfolio spanning Rust/C++ systems work, TypeScript microservices on Cloudflare, and a local-first voice assistant. Comfortable reverse-engineering binary formats, designing REST/WebSocket services, and carrying products from prototype to signed release.',
  links: [
    { label: 'GitHub', href: 'https://github.com/Thanukamax', text: 'github.com/Thanukamax' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thanuka-perera-889240337', text: 'LinkedIn' },
    { label: 'Portfolio', href: 'https://thanukamax.github.io', text: 'thanukamax.github.io' },
  ],
};

export type SkillGroup = { label: string; items: string };
export const skills: SkillGroup[] = [
  { label: 'Languages', items: 'TypeScript/JavaScript · Python · Java · C++ · C# · Rust · Go · Lua' },
  { label: 'Backend & APIs', items: 'Node.js · Bun · Hono · FastAPI · Java/JAX-RS (Jersey) · REST · WebSockets · OpenAPI · Drizzle ORM' },
  { label: 'Frontend & Desktop', items: 'React · Next.js · Astro · Tailwind CSS · Tauri v2 (Rust + web)' },
  { label: 'Cloud & Infra', items: 'Cloudflare (Workers, D1, R2, Queues, Durable Objects, Vectorize, Workers AI) · Docker · GitHub Actions · CI/CD' },
  { label: 'AI / ML', items: 'Multi-agent systems · RAG (Vectorize) · local LLM inference (Ollama) · ONNX runtime · tool-calling agents' },
  { label: 'Systems & Tooling', items: 'Vulkan 1.3 · CMake/Ninja · reverse engineering (Ghidra, binary formats, Wireshark) · CLI/TUI design · packaging (PyPI, Homebrew, AUR)' },
  { label: 'Game & 3D', items: 'Unreal Engine 5 · Unity · Blender' },
];

export type Entry = {
  title: string;
  org?: string;
  orgHref?: string;
  meta?: string; // dates / right-aligned
  context?: string; // small note after org
  stack?: string;
  links?: { label: string; href: string }[];
  bullets: string[];
};

export const experience: Entry[] = [
  {
    title: 'CCTV Pipeline Engineer',
    org: 'CROW — Cognitive Reasoning Observation Watcher',
    orgHref: 'https://github.com/CROW-B3',
    context: 'Software Development Group Project · IIT / University of Westminster',
    meta: '2026 — Present',
    bullets: [
      'Designed and built the end-to-end CCTV ingestion pipeline: a Bun CLI streaming live RTSP / local video to a Cloudflare Worker ingest service over WebSockets.',
      'Built cctv-ingest-service on Cloudflare Workers + Durable Objects, forwarding frames to Google Gemini 2.0 Flash for real-time multimodal inference and persisting structured results into the platform’s data pipeline.',
      'Reverse-engineered Frigate NVR (go2rtc, ONVIF, event state machine) to design the v2 edge-gateway architecture.',
      'Contributor to the wider platform: 20+ TypeScript/Bun/Hono microservices on Cloudflare, 3000+ commits, 6-person team, 2 production clients.',
    ],
  },
  {
    title: 'Growth & Content Associate',
    org: 'BitByBit (bbyb.dev)',
    orgHref: 'https://bbyb.dev',
    context: 'AI-native OS startup · Meta / Shopify Partner',
    meta: '2024 — Present',
    bullets: [
      'Contribute engineering work to the company’s open-source repos (Astro / React / Cloudflare Workers) via a fork-and-PR workflow — 4 merged PRs across the studio site, blog, and a database tooling repo.',
      'Shipped a scroll-performance pass on the studio site (PR #35): integrated Lenis smooth-wheel easing with rAF-throttled scroll hooks, resize-cached transforms, and prefers-reduced-motion accessibility gates.',
      'Authored a published engineering blog post on a Drizzle + Cloudflare KV cache adapter; alongside this, run go-to-market campaigns and produce multimedia assets (Premiere Pro, After Effects).',
    ],
    links: [
      { label: 'all 4 PRs', href: 'https://github.com/search?q=author%3AThanukamax+org%3ABitByBit-B3+is%3Apr+is%3Amerged&type=pullrequests' },
      { label: 'blog post', href: 'https://blog.bbyb.dev/drizzle-cloudflare-kv-cache-adapter' },
    ],
  },
];

export const projects: Entry[] = [
  {
    title: 'shrinkray — Unreal Engine game-install optimizer',
    stack: 'Rust · C# · React · TypeScript · Tauri v2 · ONNX Runtime · CUE4Parse',
    links: [{ label: 'GitHub', href: 'https://github.com/Thanukamax/shrinkray' }],
    bullets: [
      'Solo-built cross-platform desktop tool (~10 MB native binary) that shrinks UE4/UE5 game installs by stripping redundant texture mip levels — Tauri v2 with a Rust core and React UI.',
      'Reverse-engineered UE4’s cooked-texture binary layout (mip table, inline payloads, .ubulk) to strip and later restore textures byte-exactly; built a C# sidecar over CUE4Parse for asset round-tripping.',
      '197-test workspace; investigating class-routed reversible compression (byte-exact backup vs. AI re-expansion) routed by texture compression settings.',
    ],
  },
  {
    title: 'Diana / Project EVA — local-first AI desktop assistant',
    stack: 'Python · Ollama · ONNX · systemd · Qt',
    links: [{ label: 'GitHub', href: 'https://github.com/Thanukamax/diana' }],
    bullets: [
      'Privacy-first voice assistant running entirely on-device: an agentic tool-loop over a local LLM with a multi-model design (separate router / embedding / chat models) and 60+ system skills.',
      'Engineered the speech pipeline to 245 ms average transcription on CPU (Parakeet-TDT INT8 via ONNX), freeing the GPU; added a kNN “learned router” that caches repeated commands to ~20 ms. 280+ tests.',
    ],
  },
  {
    title: 'donghua-cli — open-source terminal streaming client',
    stack: 'Python · Textual · httpx · selectolax · MPV',
    links: [
      { label: 'GitHub', href: 'https://github.com/Thanukamax/donghua-cli' },
      { label: 'PyPI', href: 'https://pypi.org/project/donghua-cli/' },
    ],
    bullets: [
      'Published, packaged Python TUI (PyPI / Homebrew / AUR) streaming and downloading animation across multiple sources with LRU caching, episode preloading, and quality up to 1080p — <15 s to playback. 53 tests, GitHub Actions CI, runs on Linux / macOS / Windows / Android (Termux).',
    ],
  },
  {
    title: 'vn2apk — PC-game → signed Android APK converter',
    stack: 'Rust · React · TypeScript · Tauri v2 · Cordova · Gradle',
    links: [{ label: 'GitHub', href: 'https://github.com/Thanukamax/vn2apk' }],
    bullets: [
      'Shipped v1.0 desktop app converting Ren’Py / RPG Maker / TyranoBuilder games into signed Android APKs, with auto-detection and install of the full toolchain (JDK, Android SDK, Gradle, Cordova) and real-time build-log streaming.',
    ],
  },
  {
    title: 'Smart Campus API — RESTful sensor-management service',
    stack: 'Java 17 · JAX-RS (Jersey) · Grizzly · Maven',
    links: [{ label: 'GitHub', href: 'https://github.com/Thanukamax/smart-campus-api' }],
    bullets: [
      'REST service managing campus rooms, sensors, and readings with input validation, type filtering, and enforced code quality (Spotless + Checkstyle).',
    ],
  },
  {
    title: 'warmcore — systems research: x86→ARM64 dynamic binary translation',
    stack: 'Rust',
    links: [{ label: 'GitHub', href: 'https://github.com/Thanukamax/warmcore' }],
    bullets: [
      'Three-repo research effort distilling a debunked “neural binary translation” pitch into a testable idea — an offline-trained oracle driving eager block translation with zero hot-path inference — plus dependency-free Rust cache/throughput microbenchmarks and an explicit “prove headroom before you claim” methodology.',
    ],
  },
];

export const gamesLine = {
  label: 'Games & Graphics',
  items: [
    { text: 'Bleeding Skies — solo UE5 game (Blueprints/C++), Game Engine Architecture coursework', href: 'https://www.youtube.com/watch?v=TlqUInBxauc' },
    { text: 'Unity 3D group game (C# gameplay + Blender assets)', href: 'https://youtu.be/_JLd96DxHOg' },
    { text: 'vulkan-renderer — a Vulkan 1.3 renderer built from scratch in C++23', href: 'https://github.com/Thanukamax/vulkan-renderer' },
  ],
};

export const education = [
  {
    title: 'University of Westminster (via Informatics Institute of Technology)',
    meta: 'Sept 2024 — Sept 2028',
    detail: 'BSc (Hons) Computer Science',
  },
  { title: 'ESOFT Metro Campus — Diploma in Information Technology', meta: 'Dec 2023 — Dec 2024', detail: '' },
  { title: 'Louvre College Pannipitiya — Cambridge GCE O/L & A/L', meta: '2021 — 2023', detail: '' },
];

export const certifications =
  'Diploma in Information Technology (DITEC), Dec 2024 · Cambridge GCE Advanced Level, Aug 2024 · Cambridge GCE Ordinary Level, Aug 2022';
