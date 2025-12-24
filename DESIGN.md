# NORI Landing Page — Design & Implementation Documentation

## Overview

NORI is a landing page for an organic ramen eatery, designed with a "Refined Industrial Warmth" aesthetic that combines Tesla's minimalist precision with Claude's organic warmth and approachability.

**Live URL**: `http://localhost:3000`

---

## Design Philosophy

### Aesthetic Direction: "Refined Industrial Warmth"

The design creates tension between two opposing forces:
- **Cold tech precision** — stark contrasts, geometric shapes, massive typography
- **Warm organic craft** — cream backgrounds, terracotta accents, handcrafted feel

This duality mirrors the brand itself: a tech-forward eatery serving traditional, organic ramen.

### Core Principles

1. **Less is more** — Every element earns its place
2. **Typography as hero** — Headlines do the heavy lifting
3. **Strategic color** — Coral accents used sparingly for maximum impact
4. **Motion with purpose** — Animations reveal content, not distract
5. **Generous whitespace** — Let the design breathe

---

## Color Palette

### Light Mode (Primary)

```css
:root {
  /* Backgrounds */
  --background: #FFFCF9;      /* Warm off-white, Claude-inspired */
  --cream: #FEF8F3;           /* Subtle hover states */
  --card: #FFFFFF;            /* Card surfaces */

  /* Text */
  --foreground: #1A1A1A;      /* Primary text, near-black */
  --muted-foreground: #737373; /* Secondary text */

  /* Accent */
  --coral: #DA7756;           /* Primary accent, terracotta */
  --coral-light: #E8A088;     /* Hover states */
  --coral-dark: #C4694A;      /* Active states */

  /* Borders */
  --border: #EDEBE8;          /* Subtle warm gray */
}
```

### Dark Mode

```css
.dark {
  --background: #0D0D0D;      /* Near-black */
  --foreground: #FAFAFA;      /* Off-white text */
  --card: #161616;            /* Elevated surfaces */
  --muted-foreground: #8A8A8A; /* Dimmed text */
  --border: #282828;          /* Subtle borders */
  /* Coral accent remains consistent */
}
```

### Color Usage Rules

| Color | Usage |
|-------|-------|
| `--coral` | CTAs, tags, highlights, accent dots, hover states |
| `--foreground` | Primary buttons, headlines, body text |
| `--muted-foreground` | Descriptions, labels, secondary info |
| `--cream` | Hover backgrounds, subtle sections |
| `--background` | Page background, card backgrounds |

---

## Typography

### Font Stack

```css
--font-display: var(--font-unbounded), system-ui, sans-serif;
--font-sans: var(--font-outfit), system-ui, sans-serif;
```

### Unbounded (Display)
- **Purpose**: Headlines, numbers, brand elements
- **Weights**: 400, 500, 600, 700, 800, 900
- **Character**: Bold, geometric, modern
- **Usage**: All `<h1>` through `<h6>`, `.font-display` class

### Outfit (Body)
- **Purpose**: Body text, navigation, descriptions
- **Weights**: 300, 400, 500, 600
- **Character**: Clean, readable, approachable
- **Usage**: Default body font, paragraphs, UI elements

### Type Scale

| Element | Size | Weight | Tracking |
|---------|------|--------|----------|
| Hero H1 | `clamp(4rem, 12vw, 11rem)` | 700 | -0.03em |
| Section H2 | `text-5xl` to `text-7xl` | 700 | tight |
| Card Title | `text-2xl` to `text-3xl` | 600 | normal |
| Body | `text-lg` to `text-xl` | 400 | normal |
| Labels | `text-xs` | 500 | 0.2-0.3em |
| Tags | `10px` | 500 | 0.2em |

### Typography Patterns

**Section Headers**:
```jsx
<p className="text-coral font-medium tracking-[0.3em] text-[11px] uppercase">
  Section Label
</p>
<h2 className="font-display text-5xl md:text-6xl font-bold">
  Headline<span className="text-coral">.</span>
</h2>
```

**Ghosted Text Effect**:
```jsx
<span className="text-foreground/15">ghosted text</span>
```

---

## Component Architecture

### 1. Navigation

**Design**: Floating pill navigation, centered, with glass-morphism on scroll.

```
┌─────────────────────────────────────────────────────┐
│  [N]  Menu   Philosophy   Visit   [ Reserve ]       │
└─────────────────────────────────────────────────────┘
```

**Features**:
- Fixed position, centered horizontally
- Transparent initially, glass-blur on scroll
- Coral logo with hover rotation
- Underline animation on link hover
- Rounded pill shape

**Key Styles**:
```jsx
className={`fixed top-6 left-1/2 -translate-x-1/2 z-50
  ${scrolled
    ? "bg-background/60 backdrop-blur-2xl border border-border/50 shadow-2xl"
    : "bg-transparent"
  } rounded-full`}
```

### 2. Hero Section

**Layout**: 12-column grid, 8:4 split

```
┌────────────────────────────────┬──────────────┐
│  ORGANIC RAMEN EATERY          │              │
│                                │   ┌──────┐   │
│  Pure                          │   │  24  │   │
│  craft                         │   │ hour │   │
│                                │   └──────┘   │
│  Description text...           │      ○       │
│                                │              │
│  [View Menu]  Our Story →      │              │
└────────────────────────────────┴──────────────┘
```

**Features**:
- Massive responsive typography with `clamp()`
- Staggered fade-up animations on load
- Floating stats card with decorative circles
- Subtle grain texture overlay
- Warm gradient orb in background
- Scroll indicator at bottom

**Background Effects**:
```jsx
{/* Grain texture */}
<div className="absolute inset-0 opacity-[0.015]"
  style={{ backgroundImage: `url("data:image/svg+xml,...")` }} />

{/* Gradient orb */}
<div className="absolute top-1/4 right-0 w-[600px] h-[600px]
  bg-gradient-to-br from-coral/10 via-coral/5 to-transparent
  rounded-full blur-3xl" />
```

### 3. Menu Section

**Layout**: Asymmetric header + 2-column grid

```
┌─────────────────┬────────────────────────────────┐
│  THE MENU       │                                │
│  Four           │  Each bowl tells a story...    │
│  bowls.         │                                │
└─────────────────┴────────────────────────────────┘

┌─────────────────────────┬─────────────────────────┐
│  ████████████████████   │  Miso Umami      $19   │
│  ██ Shoyu Classic ███   │  Description...        │
│  ██    $18        ███   │                    →   │
│  ████████████████████   │                        │
├─────────────────────────┼─────────────────────────┤
│  Tonkotsu Pure   $21   │  Vegetal         $17   │
│  Description...        │  Description...        │
│                    →   │                    →   │
└─────────────────────────┴─────────────────────────┘
```

**Features**:
- Featured card (Shoyu Classic) with inverted dark theme
- 1px border grid using `gap-px bg-border` technique
- Hover reveals arrow button
- Tags positioned absolutely in top-right
- Scroll-triggered staggered animations

**Featured Card Pattern**:
```jsx
className={dish.featured
  ? "bg-foreground text-background hover:scale-[1.02]"
  : "bg-card hover:bg-cream hover:border-border/50"
}
```

### 4. Philosophy Section

**Layout**: 2-column, dark background

```
┌─────────────────────────────────────────────────────┐
│                 DARK BACKGROUND                     │
│  ┌─────────────┐    PHILOSOPHY                     │
│  │             │    Less, but                       │
│  │     01      │    better.                        │
│  │   (Less     │                                   │
│  │  is more)   │    Description paragraph...       │
│  │             │                                   │
│  └─────────────┘    12        100mi      0         │
│                     FARMS     RADIUS     PRESERV.  │
└─────────────────────────────────────────────────────┘
```

**Features**:
- Full-width dark section for contrast
- Giant "01" watermark number
- "Less is more" centered overlay
- Stats row with highlighted "0 Preservatives"
- Decorative circle borders
- Scale animation on scroll

### 5. Location Section

**Layout**: 5:7 column split

```
┌──────────────────┬──────────────────────────────┐
│  VISIT           │                              │
│  Find us.        │    ┌──────────────────────┐  │
│                  │    │    [Open now]        │  │
│  ADDRESS         │    │                      │  │
│  127 Craft St    │    │        ●             │  │
│  San Francisco   │    │   Interactive map    │  │
│                  │    │                      │  │
│  HOURS           │    └──────────────────────┘  │
│  Tue-Sun         │                              │
│                  │                              │
│  [Make Reserv.]  │                              │
└──────────────────┴──────────────────────────────┘
```

**Features**:
- Clean information hierarchy with uppercase labels
- Coral CTA button with shadow
- Styled map placeholder with gradient
- Pulsing location indicator
- "Open now" status badge
- Slide-in animation from right

### 6. Footer

**Layout**: Three-column flex

```
┌─────────────────────────────────────────────────────┐
│  [N] nori    Instagram  Twitter  Newsletter   © 2024│
└─────────────────────────────────────────────────────┘
```

**Features**:
- Minimal single-row layout
- Logo + wordmark
- Social links with hover states
- Copyright text

---

## Animation System

### Scroll-Triggered Animations

Using Intersection Observer hook:

```jsx
const useInView = (options = {}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);  // One-way trigger
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
};
```

### Animation Patterns

**Fade Up**:
```jsx
className={`transition-all duration-700 ${
  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
}`}
```

**Slide In Right**:
```jsx
className={`transition-all duration-1000 ${
  isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
}`}
```

**Scale In**:
```jsx
className={`transition-all duration-1000 ${
  isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
}`}
```

**Staggered Children**:
```jsx
style={{ transitionDelay: `${300 + index * 100}ms` }}
```

### Timing Guidelines

| Animation | Duration | Easing |
|-----------|----------|--------|
| Navigation blur | 700ms | ease-out |
| Hero elements | 1000ms | ease-out |
| Section reveals | 700ms | default |
| Hover states | 200-300ms | default |
| Button scale | 300ms | default |

---

## Responsive Behavior

### Breakpoints

```
sm:  640px   - Mobile landscape
md:  768px   - Tablets
lg:  1024px  - Desktop
xl:  1280px  - Large desktop
```

### Key Responsive Patterns

**Typography Scaling**:
```jsx
text-5xl md:text-6xl lg:text-7xl  // Section headers
text-[clamp(4rem,12vw,11rem)]     // Hero (fluid)
```

**Grid Adjustments**:
```jsx
grid md:grid-cols-2               // Menu cards
grid lg:grid-cols-12              // Complex layouts
lg:col-span-8                     // Flexible spanning
```

**Navigation**:
```jsx
<div className="hidden md:flex">  // Hide links on mobile
```

**Spacing**:
```jsx
py-32 md:py-48                    // Section padding
gap-12 lg:gap-24                  // Grid gaps
px-6 lg:px-12                     // Container padding
```

---

## File Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme variables, base styles
│   │   ├── layout.tsx           # Root layout, font loading
│   │   ├── page.tsx             # Landing page components
│   │   └── favicon.ico
│   ├── components/
│   │   └── ui/
│   │       ├── button.tsx       # shadcn Button component
│   │       └── card.tsx         # shadcn Card component
│   └── lib/
│       └── utils.ts             # cn() utility function
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── DESIGN.md                    # This documentation
```

---

## Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.1 | React framework |
| React | 19.2.3 | UI library |
| Tailwind CSS | v4 | Utility-first CSS |
| shadcn/ui | latest | Component primitives |
| TypeScript | 5.x | Type safety |
| Unbounded | Google Font | Display typography |
| Outfit | Google Font | Body typography |

---

## Performance Considerations

1. **Font Loading**: Using Next.js font optimization (`next/font/google`) for zero layout shift
2. **CSS-only animations**: Transitions and transforms for GPU acceleration
3. **Intersection Observer**: Lazy animation triggers reduce initial load
4. **Static Generation**: Page is statically generated at build time
5. **Image Optimization**: SVG icons inline, no external image dependencies

---

## Accessibility

- Semantic HTML structure (`<nav>`, `<main>`, `<section>`, `<footer>`)
- Sufficient color contrast ratios
- Focus-visible states on interactive elements
- Smooth scroll behavior for anchor links
- `prefers-reduced-motion` respected via Tailwind

---

## Future Enhancements

1. **Dark mode toggle** — Add UI control for theme switching
2. **Real map integration** — Mapbox or Google Maps embed
3. **Reservation form** — Modal or dedicated page
4. **Menu detail pages** — Individual bowl pages with full descriptions
5. **Image assets** — Hero imagery, food photography
6. **Parallax effects** — Subtle depth on scroll
7. **Page transitions** — Framer Motion for route changes

---

## Development Workflow

### Tools Used

This landing page was developed using an AI-assisted workflow with the following tools:

| Tool | Purpose |
|------|---------|
| **Claude Code** | AI pair programming, code generation, file editing |
| **Anthropic frontend-design skill** | Design system guidance, aesthetic direction |
| **Claude in Chrome** | Browser automation, visual testing, screenshots |

### Claude in Chrome Integration

The design was iteratively tested using **Claude in Chrome** browser automation:

```
● Claude in Chrome[tabs_context_mcp]
  ⎿  Created new tab group

● Claude in Chrome[navigate](http://localhost:3000)
  ⎿  Navigation completed

● Claude in Chrome[computer](wait 2s)
  ⎿  Action completed

● Claude in Chrome[computer](screenshot)
  ⎿  Captured hero section

● Claude in Chrome[computer](scroll down)
  ⎿  Scrolled to Menu section

● Claude in Chrome[computer](screenshot)
  ⎿  Captured menu cards

● Claude in Chrome[computer](scroll down)
  ⎿  Scrolled to Philosophy section

● Claude in Chrome[computer](screenshot)
  ⎿  Captured dark section with stats

● Claude in Chrome[computer](scroll down)
  ⎿  Scrolled to Location section

● Claude in Chrome[computer](screenshot)
  ⎿  Captured map and footer
```

This allowed for:
- **Real-time visual feedback** — Screenshots captured after each scroll
- **Layout verification** — Confirmed responsive grid behavior
- **Animation testing** — Verified scroll-triggered reveals
- **Cross-section review** — Ensured visual consistency throughout

### Development Process

1. **Planning** — Entered plan mode to design implementation approach
2. **Color system** — Updated `globals.css` with Claude-inspired warm palette
3. **Font loading** — Configured Next.js font optimization in `layout.tsx`
4. **Component development** — Built each section in `page.tsx`
5. **Visual testing** — Used Claude in Chrome to screenshot and scroll through page
6. **Iteration** — Refined based on visual feedback
7. **Documentation** — Generated this design documentation

---

## Credits

- **Design System**: Inspired by Tesla's minimalism + Claude's warmth
- **Fonts**: Google Fonts (Unbounded, Outfit)
- **Icons**: Custom SVG (bowl, noodle wave)
- **Framework**: shadcn/ui component patterns
- **Built with**: Claude Code + Anthropic frontend-design skill
- **Visual Testing**: Claude in Chrome browser automation
