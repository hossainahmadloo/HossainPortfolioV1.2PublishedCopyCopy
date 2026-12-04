# Plan: Add "Measuring Success & Product Impact" Section to DriveeCaseStudy

## Context

کیس استادی Drivee.ai یک صفحه دو ستونه با sidebar navigation دارد. کاربر می‌خواهد یک بخش جدید کامل به نام "Measuring Success & Product Impact" اضافه شود که شامل ۵ KPI، یک Impact Framework، AI Trust Metrics، مقایسه Before/After عملیاتی، و یک insight کلیدی است. این بخش باید دقیقاً با استایل موجود صفحه هماهنگ باشد.

## File to Modify

`/workspaces/default/code/src/app/components/DriveeCaseStudy.tsx`

## Changes Required

### 1. Add new import icon
Add `TrendingDown` (or reuse existing icons) from `lucide-react`. The content needs: `Target`, `CheckCircle2`, `TrendingUp`, `ArrowRight` — all already imported. Add `GitBranch` for the KPI section icon (already imported in Sharif file — check if present). Use `BarChart2` which is already imported for the new section icon.

Actually the best icon for this section: `BarChart2` is used for "results". Use `TrendingUp` for the new KPIs section — it's already imported.

### 2. Add nav entry
Insert a new entry in `NAV_SECTIONS` **between** `alerts` and `results`:

```typescript
{ id: "kpis", label: "سنجش موفقیت", icon: TrendingUp },
```

### 3. Add the section in JSX
Insert a full `<section id="kpis">` block **between** `</section>` (alerts) and `<Divider />` before `results`, with `<Divider />` separating it from both sides.

## Section Structure (4 sub-blocks)

### A — Section intro (2 paragraphs) + Impact Framework flow
- Intro text: 2 paragraphs from Section Description
- Impact Framework: a vertical centered flow with 6 steps connected by arrows, using gradient-colored numbered circles + labels
  - Research Insights → Problem Definition → Design Decisions → AI Workflows → Success Metrics → Business Outcomes
  - Style: centered flex-col, `GREEN` accent dots, connecting arrow line

### B — 5 KPI cards (grid 1-col, each card expanded)
Each KPI card contains 4 sub-columns: Problem | Discovery Methods | Design Decision | Outcome
- Card wrapper: `rounded-xl p-5`, border `${GREEN}25`
- KPI number badge: gradient `GREEN→BLUE`, white text
- Sub-sections inside each card: 2×2 grid with labeled sections

### C — AI Trust Metrics (4 items in 2×2 grid)
- Section: `${BLUE}09` background, `${BLUE}35` border
- 4 items: Human Override, AI Qualification Accuracy, AI Response Quality, Brand Voice Consistency
- Each: icon emoji + title + description

### D — Operational Transformation (Before / After 2-col)
- Left col (Before): red-tinted cards with ✗ prefix
- Right col (After): green-tinted cards with ✓ prefix
- Pattern: same as Sharif LIMS workflow Before/After

### E — Key Product Insight (full-width highlighted quote)
- Full-width card with `${GREEN}09` bg, left accent border
- Large quote mark, 3 paragraphs of text
- No download CTA needed

## Reused Patterns
- `FadeIn` with staggered delays (0, 0.08, 0.14, 0.22…)
- `SectionHeading` with `TrendingUp` icon, no badge
- `Divider` before and after the section
- `rounded-xl p-5`, `rgba(255,255,255,0.04)` cards
- `grid grid-cols-2 gap-5` for side-by-side layouts
- `${GREEN}09` / `${GREEN}35` for highlighted boxes
- `${BLUE}09` / `${BLUE}35` for AI/secondary boxes
- Number step circles: `linear-gradient(135deg, ${GREEN}, ${BLUE})`

## Verification
- Open the Drivee.ai case study page (click id=1)
- Confirm the new nav item "سنجش موفقیت" appears in the sidebar
- Scroll to the section — confirm 5 KPI cards, Impact Framework, AI Trust, Before/After, and Key Insight render
- Confirm scroll-spy highlights "سنجش موفقیت" in the sidebar when the section is in view
- Confirm the progress bar increments correctly (now 10 sections instead of 9)
