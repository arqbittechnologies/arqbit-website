# ArQbit Technologies Pvt. Ltd. — Website

Official website for **ArQbit Technologies Pvt. Ltd.** (Core Division: **ArQbit Quantum AI**), India’s evidence-led deep-tech R&D partner across Quantum Computing, AI, AI Chip Design, Post-Quantum Cryptography, Robotics & Sustainable Engineering.

## Project Structure

```text
arqbit-website/
├── CNAME                           # Custom domain configuration (arqbit.in)
├── index.html                      # Semantic HTML5 markup
├── css/
│   ├── style.css                   # Design tokens, palette, layout & components
│   ├── animations.css              # Scroll-driven marquees, reveals, parallax & dialog motion
│   └── responsive.css              # Responsive breakpoints (360px–1440px+) & stacked tables
├── js/
│   ├── navigation.js               # Sticky header, scrollspy & accessible <dialog> drawer
│   ├── animations.js               # IntersectionObserver reveals, marquee/parallax fallbacks
│   └── script.js                   # Video toggle, certificate lightbox, tabs & enquiry form
├── assets/
│   ├── docs/                       # Company profile & R2I AICTE brochure PDFs
│   ├── icons/
│   │   └── brand-mark.svg          # Geometric SVG favicon
│   ├── images/                     # Logo, certificate, lab imagery & 3D purple sculptures
│   └── videos/                     # Hero lab film preview (hero-bg.mp4)
└── README.md
```

## Design System

### Colour Palette (Light-First Editorial System)

| Token | Colour | HEX | Usage |
|---|---|---|---|
| `--color-white` | Pure White | `#FFFFFF` | Main surfaces and cards |
| `--color-bg` | Off White | `#F7F7F8` | Primary outer page canvas |
| `--color-surface-soft` | Soft Grey | `#EEEEF1` | Secondary surfaces and dividers |
| `--color-charcoal` | Charcoal | `#202024` | Dark feature surfaces and secondary ink |
| `--color-black` | Deep Black | `#151519` | Strong contrast panels & primary buttons |
| `--color-purple-soft` | Soft Purple | `#A78BFA` | Secondary highlights on dark surfaces |
| `--color-lavender` | Lavender | `#B9A0F5` | Subtle accents & navigation menu trigger |
| `--color-purple` | Deep Purple | `#7854D8` | Primary accent & interactive elements |

### Typography

- **Google Sans ONLY** (`400` Regular, `500` Medium, `600` Semibold, `700` Bold, `Italic`, and `Bold Italic`) loaded via Google Fonts.

## Running Locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
