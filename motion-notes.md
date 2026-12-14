# Motion Notes — Reference Study & ONYXSTRONG Motion System

> **Reference studied:** `https://www.ramotion.com` (inspected live in Chrome at `1280×720` with Chrome DevTools)
> **Rule:** Match this level of craft, restraint, and responsiveness — do not copy code, text, logos, images, or exact layout.

---

## 1. What Moves, When, How Fast & With What Easing on the Reference

| Element / Moment | Trigger | What Moves | Speed / Duration | Easing / Feel |
| :--- | :--- | :--- | :--- | :--- |
| **Page Paint & Hero** | Initial load (after fonts ready) | Font-gated visibility prevents FOUT/layout shift (`CLS: 0.00`). Hero copy sits cleanly above a full-width autoplaying media container. | Immediate settle; media loop at 30fps | Zero bounce, editorial calm |
| **Smart Fixed Navbar (`82px`)** | Scroll direction & top offset | Transparent at `y = 0`; slides up out of view (`translateY(-100%)` / `-82px`) when scrolling down; slides back down (`translateY(0)`) with opaque white backdrop on scroll up. | Smooth scroll-linked slide | Snappy, unobtrusive |
| **Nav Link Underlines** | Pointer hover | `1px` bottom `::after` line expands `width: 0 → 100%` paired with link text color shift. | `0.1s` (underline), `0.3s` (color) | `ease-out` / `ease-in-out` |
| **Section Action Links (`→`)** | Pointer hover | Bottom border / underline activates smoothly alongside subtle directional affordance. | `0.3s` | `ease-out` |
| **Pill CTA Buttons** | Pointer hover | Dual-layer text (`overflow: hidden`) swaps smoothly while fill/border invert contrast (solid ↔ outlined pill). | `0.3s` | `ease` / `ease-in-out` |
| **Interactive Logo / Card Grid** | Pointer hover | Active item stays `opacity: 1, scale(1)` while sibling items dim; supporting detail text reveals cleanly without layout shift. | `0.3s` (opacity), `0.5s` (transform) | `ease-in` / `ease-in-out` |
| **Asymmetric Media Cards** | Scroll into viewport + hover | Media activates only when intersecting viewport; resting cards show clean titles and disclose outcome summary on hover. | Immediate intersection trigger + hover transition | Smooth, 60fps |
| **Signature Diagram ("Intersection")** | Scroll into viewport | Overlapping dark circles expand into concentric dashed orbital rings; primary labels glide to new anchors and invert color (`#FFF → #262626`); satellite pills settle outward. | `1.0s` (center label), `1.2s` (outer labels), `0.8s` (pills) | `cubic-bezier(0.89, 0.34, 0.2, 0.83)` for center focal shift; `ease` / `ease-out` for supporting elements |
| **Service Pills** | Pointer hover | Label accent shifts, arrow `→` reveals, and a tilted preview stack rises above the pill. | `0.5s` | `ease-out` |
| **Hero Media Custom Cursor** | Pointer enter/move/leave | Floating pill cursor scales `0 → 1` (`opacity: 0 → 1`) and tracks cursor coordinates across the frame. | `0.3s` (scale/opacity), live `x/y` follow | `ease-out` |

---

## 2. Core Polish Principles Observed

1. **Zero Layout Shift (`CLS: 0.00`)**: Every reveal uses `transform`, `opacity`, `clip-path`, or SVG `stroke-dashoffset` inside reserved containers — never animating height, width (on layout boxes), or margins that cause page jitter.
2. **Restrained Baseline + Memorable Focal Moments**: Micro-interactions are crisp (`0.1s–0.3s`), leaving visual bandwidth for one signature scroll-driven storytelling system and distinct per-section choreography.
3. **Progressive Disclosure**: Resting states look clean, airy, and readable; dense details or secondary indicators reveal smoothly on scroll or hover intent.
4. **Directional Awareness**: The navbar gets out of the way when reading downward and returns immediately on upward scroll intent.

---

## 3. Motion Architecture Plan for ONYXSTRONG WORKS

- **Smooth Scrolling**: Lenis synced cleanly with GSAP `ScrollTrigger.update` and `gsap.ticker` for silky scroll inertia (`1.1s` dampened feel).
- **Intro Loader (`<= 1.5s`)**: Minimal white/light-green stage where an SVG railway track + sleeper ties draw themselves (`stroke-dashoffset`, `power2.inOut`), then slide/fade cleanly into the Hero without layout jump.
- **Smart Sticky Navbar**: Transparent/crisp white at top; hides (`translateY(-100%)`) on scroll down after `80px`, reappears (`translateY(0)`) with white backdrop + subtle teal hairline on scroll up; nav links get fast `0.15s ease-out` underline slides; `"Request a proposal"` button uses magnetic pointer pull + tactile contrast inversion (`0.3s ease`).
- **Hero Choreography**: Headline lines rise smoothly out of `overflow: hidden` masks (`0.75s`, `power3.out`, `0.09s` stagger); right-side engineering imagery reveals via directional `clip-path` wipe + slow scale settle (`1.1s`, `1.08 → 1.0`, `power2.out`) with subtle mouse parallax (`±10px` damped `gsap.quickTo`).
- **Signature Scroll Track (Desktop + Mobile)**:
  - *Desktop*: A continuous vertical SVG railway track runs beside the service sections; `ScrollTrigger` scrubs `strokeDashoffset` so the rail draws with scroll while a clean geometric locomotive/train marker glides along the path. Each service section acts as a named "station" node that illuminates (`#25A687` ring + pulse) as the train arrives.
  - *Mobile (`< 768px`)*: Compact thin right/left edge progress rail with station dots to preserve full reading width and zero horizontal overflow.
- **Unique Section Choreography (No Repeated Generic Fade-Ups)**:
  1. **Who We Are**: Editorial text lockup with staggered team discipline pills sliding in cleanly (`x` / `opacity`) and Core Commitment card border-accent draw.
  2. **Railway Engineering (Pinned)**: `ScrollTrigger` pins the section on desktop while smoothly stepping through the 3 columns (`Alignment & Geometry` → `Yard & Siding Planning` → `Connectivity & Documentation`) with an active track-indicator bar and clean card transitions (clean stacked layout on mobile).
  3. **Signalling & Telecom (S&T)**: Each of the 4 cards features a crisp railway signal indicator whose aspect transitions from red (`#DC2626`) to amber/green (`#25A687`) as its card enters/activates on scroll.
  4. **Electrical, OHE & Roads**: Dual split showcases featuring `ohe-track.png` and `road-works.png` with opposite gentle parallax drift, image zoom on card hover (`scale(1.04)` over `0.5s ease-out`), and staggered bullet reveals.
  5. **Bridges & Structures**: Interactive SVG truss/arch bridge schematic progressively draws its piers, deck, and arch spans (`stroke-dashoffset`) scrubbed to scroll alongside the 4 structural capability cards.
  6. **Survey & Geospatial**: Scroll-linked UAV/drone SVG icon flies across a topographic canvas, revealing concentric SVG contour lines and survey control points (`DGPS` / `Total Station` markers) along its flight path.
  7. **Software**: Smooth, hardware-accelerated infinite horizontal marquee (`translate3d`) of the 6 software platforms (text + minimal geometric discipline tags, no third-party logos) that pauses smoothly on hover/focus.
  8. **Why Choose Us**: Numbered pillar rows with clean horizontal hairline rules drawing left-to-right and subtle hover highlight shift.
  9. **Vision, Mission & Areas of Expertise**: Split commitment panel + interactive expertise rows with arrow slide micro-interactions (`translateX(6px)` over `0.25s ease-out`).
- **Accessibility**: Full `prefers-reduced-motion: reduce` support via `gsap.matchMedia()` — skips intro delay, disables scroll pinning/parallax/marquee auto-scroll, and renders all content and SVG diagrams immediately visible and legible.
