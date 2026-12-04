# Plan: 5 Distinct Portfolio Styles with Full Section Redesigns

## Context

The current portfolio has 5 color/font themes but they all share identical section layouts and component shapes — only colors and borders change. The user wants each style to feel like a genuinely different design system: different card shapes, section layouts, hero structures, and visual languages.

---

## Architecture Decision

**Approach**: Extend `PortfolioTemplate.tsx` to accept a `layout` field from the theme, then replace each major section with a switch between 5 layout variants. Sections are extracted into named sub-component functions inside `PortfolioTemplate.tsx`, each with a branch per layout.

**Why not 5 separate files?** All 5 themes share the same data (`portfolioDataFa`), state (activeTab, pwModal), and helpers (FadeIn, StaggerCard, SectionLabel). Keeping them in one file avoids massive duplication and keeps routing simple.

**Files to modify:**
- `src/app/components/style-themes.ts` — add `layout` field to interface + all 5 themes
- `src/app/components/PortfolioTemplate.tsx` — redesign 6 sections × 5 variants each

---

## 5 Style Designs

### 1 — `dark` / تاریک مینیمال (layout: "minimal")
> Current design. No changes needed to logic — serves as baseline.

### 2 — `handwriting` / دست‌نوشته (layout: "handwriting")
Warm cream paper feel. Organic, informal, human.

| Section | Design |
|---|---|
| **Hero** | Centered layout. No profile photo. `d.headline` in large font with an ink-stroke `border-bottom` underline decoration (3px wavy). Keywords shown as hand-tagged pills with slightly rotated angles (`transform: rotate(-1deg)` / `rotate(1deg)` alternating). |
| **Case Studies** | Vertical stacked cards (no tabs). Each card is a folded-corner paper note (`before` pseudo-element for corner fold). Shows image, title, tags, description. Navigator becomes numbered ink stamps. |
| **Process** | Horizontal timeline with connecting dotted line. Each step is a circle node with step number inside, title + description below. |
| **Services** | Simple vertical list separated by ruled ink lines. No grid — just three `<section>` blocks stacked with an underline separator and a hand-drawn bullet (•) marker. |
| **Testimonials** | One large quote at a time in a centered card. Navigation: left/right arrow ink buttons. Quote text in italic, large size. |
| **Tools** | Simple tag cloud — all tools dumped into one `flex-wrap` container with varying subtle background tints. No category grouping boxes. |

### 3 — `notebook` / دفترچه (layout: "notebook")
Graph-paper background, blueprint palette. Structured like an actual notebook page.

| Section | Design |
|---|---|
| **Hero** | Left-aligned. Heading styled as a page title with a double underline. A "sticky note" `div` (yellow tint, slight shadow, 3° rotation) on the right side shows key stats (years exp, projects, users). Profile image replaced by this stats note. |
| **Process** | Checklist style: each step is a row with a `☐` or `☑` checkbox SVG icon, step number in monospace, bold title, and description. Items separated by light grid lines. |
| **Case Studies** | Post-it card grid: each case study is a `180×180px` square card with slight rotation alternating (−1.5°, +1°, −0.5°). Background is a sticky-note yellow/cyan/pink tint per card. On hover: card lifts and straightens to 0°. Clicking a post-it expands to the full tab panel. |
| **Services** | Table layout: `<table>`-like structure with left column = category title, right column = bulleted items. Horizontal rules between rows in grid-paper color. |
| **Testimonials** | Each testimonial shown as a lined-paper block — actual horizontal line rules behind the text (CSS `repeating-linear-gradient`). Author info at bottom like a notebook signature. |
| **Tools** | Grouped by category with a ruled underline header. Tools listed as comma-separated inline text, not pills. Monospace font. |

### 4 — `bauhaus` / باوهاوس (layout: "bauhaus")
Bold geometry. Black borders. Strong contrast. Constructivist poster aesthetic.

| Section | Design |
|---|---|
| **Hero** | Full-width split: 60% text left, 40% solid colored block right (`t.accent` = red). Heading very large (60px+), heavy black text. Availability badge replaced by a bold red geometric label strip across the top. Keywords displayed as uppercase bold labels separated by `|`. |
| **Process** | Large step numbers as full-width decorative elements (100px, very light opacity). Step content in a two-column row beside each number. Black top-border separates steps. |
| **Case Studies** | Full-width horizontal bands — each case study occupies a full-width row (no tabs). Left side: project number + name + tags. Right side: image in a fixed-height block. Active/expanded shows description below. Click to expand inline. |
| **Services** | Three bold colored columns: each service gets its own column with a solid `t.accent`-tinted header block (dark bg, white text for title), then items below in black on white. |
| **Testimonials** | Oversized opening `"` quotation mark (120px, red) above the quote. Quote text very large (22px). Author info in small uppercase below a black horizontal rule. |
| **Tools** | Grid of tool names in bold uppercase inside black-bordered rectangular cells. Category shown as a black banner header above each group. |

### 5 — `editorial` / مجله (layout: "editorial")
Magazine editorial aesthetic. Elegant asymmetry. Refined typography.

| Section | Design |
|---|---|
| **Hero** | Full-viewport height. Profile image as a large right-side background (50% width). Text on left: small overline label, large elegant headline in thin weight, refined body text, CTA links styled as underlined text-links (not pill buttons). |
| **Case Studies** | Asymmetric editorial grid — first case study gets a wide featured card (full row), subsequent ones are 1/2 + 1/2. OR: magazine-style layout with alternating left/right image positions per tab. Rich typography for project name. |
| **Process** | Two-column editorial: step numbers in a narrow left column as large-but-thin numerals (`fontWeight: 300`). Step content in wider right column. Thin horizontal rule separates each step. |
| **Services** | Elegant horizontal layout: three columns separated by thin vertical rules (`borderInlineEnd`). Icon replaced by a small decorative dash or ornament. Text is refined with generous line-height (2.2). |
| **Testimonials** | Magazine pull-quote style: centered, quote in large italic, no card border, just generous whitespace. Author shown with small caps. |
| **Tools** | Two-column editorial grid per category. Category name is a small-caps running header. Tools listed as refined inline text separated by thin dots. |

---

## Implementation Steps

### Step 1 — Update `style-themes.ts`
Add `layout: string` field to `PortfolioTheme` interface. Set `layout` value on all 5 themes:
- dark → `"minimal"`, handwriting → `"handwriting"`, notebook → `"notebook"`, bauhaus → `"bauhaus"`, editorial → `"editorial"`

### Step 2 — Restructure `PortfolioTemplate.tsx`

Extract each section into a named function that accepts theme/data/helpers and switches on `t.layout` (or `(t as any).layout`):

```
function HeroSection({ t, d, l, isRtl, headFont, ArrowForward, onWorksClick, onAboutClick })
function CaseStudiesSection({ t, d, isRtl, headFont, ... })
function ProcessSection({ t, d, l, isRtl, headFont })
function ServicesSection({ t, d, l, isRtl, headFont })
function TestimonialsSection({ t, d, l, isRtl, headFont })
function ToolsSection({ t, d, l, isRtl, headFont })
```

Each function has a switch/if-else on `t.id` (or `layout` field) returning the appropriate JSX variant.

The main `PortfolioTemplate` function becomes a thin coordinator that calls these section functions and handles shared state (pwModal, activeTab).

### Step 3 — Add fonts for editorial/bauhaus
`fonts.css` already has `Playfair Display`, `Space Mono`, `Space Grotesk`, `Lora`. No new imports needed.

### Step 4 — Update theme objects
- `handwriting`: `borderStyle: "dashed"`, `borderW: "2px"`, warm palette ✓ (already done)
- `notebook`: `bgImage` = graph paper CSS gradient ✓ (already done)
- `bauhaus`: `headingWeight: 900`, `radius: "0px"` ✓ (already done)
- `editorial`: `radius: "12px"`, `headingWeight: 400` ✓ (already done)

---

## Key Reuse Points

- `FadeIn`, `StaggerCard`, `SectionLabel`, `AnimatedCounter` — reuse across all layouts
- `caseStudyDetailsFa` — already imported for thumbnail images
- `bs` variable (borderStyle) — already computed
- Password modal — shared, no changes needed
- `FloatingCTA` / `ChatBot` — shared, no changes needed

---

## Verification

After implementation:
1. Open the portfolio — theme switcher pill appears at bottom
2. Switch through all 5 themes — each should look meaningfully different in hero layout, case study display, and card design
3. Verify RTL direction is preserved across all layouts
4. Verify case study navigation (password modal for id=1, normal click for others) works on all layouts
5. Verify dot/tab navigation in case studies works on layouts that keep the tab mechanic
