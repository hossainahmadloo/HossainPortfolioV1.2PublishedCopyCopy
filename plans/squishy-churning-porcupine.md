# Plan: Cursor Glow Effect (Random Color, Blurred Circle)

## Context
User wants a decorative cursor glow effect: a blurred circle that follows the mouse pointer and randomly changes color over time. No existing cursor tracking in the codebase. Effect should appear on all pages globally.

## Implementation

### New file: `src/app/components/CursorGlow.tsx`
A self-contained component with:
- `mousemove` listener on `window` → updates `x, y` state (or ref)
- A `<div>` positioned `fixed`, `pointer-events-none`, `z-[9998]` (below modals)
- Styled as a blurred circle: `width: 400px, height: 400px, border-radius: 50%, filter: blur(80px), opacity: 0.18`
- Translate by `(-50%, -50%)` so it's centered on cursor
- Smooth following: use CSS `transition: transform 0.12s ease-out` (or `left/top` with transition)
- Color: a `useEffect` that runs `setInterval` every ~2s, picking a random color from a curated palette matching the dark minimal theme: `["#46A5EC", "#37ACAC", "#7c3aed", "#888888", "#D6A22A"]`
- Color transition: `transition: background-color 1.5s ease`

### Modify: `src/app/App.tsx`
Add `<CursorGlow />` inside the RouterProvider wrapper (wrap in a fragment or a div).

Since `App.tsx` returns `<RouterProvider>` directly, wrap with:
```tsx
<>
  <RouterProvider router={router} future={{ v7_startTransition: true }} />
  <CursorGlow />
</>
```

## Files Changed
- `src/app/components/CursorGlow.tsx` — new file
- `src/app/App.tsx` — add `<CursorGlow />` alongside RouterProvider

## Verification
Open the app → move mouse around → blurred colored circle follows cursor → color changes randomly every ~2s with smooth fade transition.
