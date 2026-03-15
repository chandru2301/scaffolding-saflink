# Home Page Load Performance — Senior UI/UX & Optimization Guide

**Context:** Home page is reported to take ~1 minute to load. This document lists likely causes and fixes from a senior UI/UX and front-end performance perspective. Prioritize by impact (LCP, then TTI, then UX).

## Implemented (WebP + doc fixes)

- **Hero images:** All hero backgrounds use **WebP** (`hm2.webp`–`hm5.webp`) in `home.component.scss` and `hero-image-slider.component.ts`; projects page delivery image uses `hm2.webp`.
- **LCP preload:** `index.html` includes `<link rel="preload" as="image" href="/assets/bg/hm2.webp">` so the LCP image is prioritized.
- **Fonts:** Google Fonts URL already uses `&display=swap` for non-blocking text.
- **Unused JS removed:** `HeroImageSliderComponent` removed from home component imports (hero uses CSS keyframe animation).
- **@defer:** “Why Choose” and “CTA” sections use `@defer (when idle)`; “Statistics” stays in initial load so counter animation can attach.
- **Client logos:** `clients.service.ts` uses WebP paths for client images in `assets/clients/Clients/`.

---

## 1. Critical: Largest Contentful Paint (LCP) — Hero Background Images

### Mistake
- **Four full-size hero images** (`hm2.jpg`, `hm3.jpg`, `hm4.jpg`, `hm5.jpg`) are referenced in CSS `background-image` and in a 15s keyframe animation.
- All four are requested as soon as the CSS is parsed; the browser does not know they are “backgrounds” and may load them eagerly.
- No `preload` for the LCP image (first hero frame), so the browser discovers it only after CSS and layout.
- Images are almost certainly **unoptimized** (dimensions, format, compression). Large JPGs (e.g. 1920×1080+ at high quality) can be 200–500 KB+ each → **~800 KB–2 MB** for the hero alone.

### Impact
- **LCP** (hero) is delayed by network and decode time for large images.
- **Total blocking time** and **CLS** can increase if images load late and shift layout.

### Fixes (in order)
1. **Optimize hero assets**
   - Resize to **max width ~1920px** (or 1440px for most screens); use 1x and 2x if needed.
   - Export as **WebP** (with JPG fallback) and keep JPG quality ~75–80.
   - Target **&lt; 150–200 KB per image** for hero slides.
2. **Preload the LCP image**
   - In `index.html` (or server-rendered head):  
     `<link rel="preload" as="image" href="/assets/bg/hm2.jpg">`  
   - Only preload the **first** hero image (the one used for LCP).
3. **Defer non-LCP hero images**
   - Load `hm3`, `hm4`, `hm5` only when needed (e.g. after FCP or via JS when the animation is about to switch), or use a single hero image initially and swap to a slider/rotation after load.
4. **Avoid swapping LCP image in CSS**
   - If the first paint uses `hm2.jpg`, avoid changing it in the first 2–3 seconds (e.g. delay the keyframe animation start) so LCP is stable.

---

## 2. Render-Blocking Resources — Fonts and CSS

### Mistake
- **Google Fonts** are loaded with a synchronous `<link rel="stylesheet">` in `index.html`. The browser blocks rendering until the font CSS is fetched and parsed.
- No `font-display: swap` (or equivalent) in the font URL, so text can stay invisible until fonts load (FOIT), hurting perceived load and LCP.

### Impact
- Delayed **First Contentful Paint (FCP)** and **LCP**.
- Risk of **layout shift** when fonts swap in.

### Fixes
1. **Use `display=swap`** in the Google Fonts URL:  
   `...&display=swap` so text appears immediately with a fallback font.
2. **Preconnect** (already present) is good; consider **preloading** the critical font file:  
   `<link rel="preload" as="font" type="font/woff2" href="..." crossorigin>`.
3. **Optional:** Self-host the two font families (Inter, Poppins) and inline only the critical font-face rules to remove a round-trip to Google.

---

## 3. JavaScript Bundle and Component Imports

### Mistake
- **Home component imports `HeroImageSliderComponent`** but the home template does **not** use it. The hero uses a CSS keyframe animation instead. The slider component (and its dependencies) are still bundled and executed for the home route.
- Any heavy or non-tree-shaken code in that component adds to parse/compile time and main-thread work (can show up as “System (self)” or script time in the Performance panel).

### Impact
- Larger **initial JS bundle** and more **main-thread time** before the page is interactive (worse TTI).
- Unnecessary work during bootstrap.

### Fixes
1. **Remove the unused import** from `home.component.ts`: delete `HeroImageSliderComponent` from `imports` and from the template if it appears anywhere.
2. **Keep route-level lazy loading** (home is already loaded via `loadComponent`); avoid adding other heavy, non-lazy imports to the home chunk unless needed for above-the-fold content.

---

## 4. CSS Size and Structure

### Mistake
- **Home component SCSS is very large** (1500+ lines). A lot of it may be for below-the-fold sections or unused breakpoints. All of it is loaded and parsed for the initial route.
- Component styles are bundled per component; large SCSS increases **CSS parse time** and can contribute to blocking.

### Impact
- Longer **style calculation** and **layout**; can add to “System (self)” or “Rendering” in the Performance panel.
- Slightly delayed FCP/LCP if CSS is large and render-blocking.

### Fixes
1. **Split SCSS**: move below-the-fold or shared styles into separate files and import only what the home page needs for the first screen.
2. **Audit unused rules**: remove dead selectors and redundant breakpoints.
3. **Consider critical CSS**: inline or preload only the CSS needed for the hero and first section; load the rest async (advanced, often done at build time).

---

## 5. No Prioritization of Above-the-Fold Content

### Mistake
- The page is structured as one long document; there is no explicit **deferral** of below-the-fold sections (e.g. “Why Choose”, “Statistics”, “CTA”). All components and DOM are created on first load.
- No **lazy loading** or **defer** for sections that are not visible in the viewport at load (Angular’s `@defer` or similar could be used).

### Impact
- More **DOM nodes**, **components**, and **watchers** than necessary for the first paint, increasing script and layout time.
- Can contribute to a feeling of “slow load” and higher TTI.

### Fixes
1. **Use `@defer`** (Angular 17+) for sections below the hero (e.g. “Why Choose”, “Statistics”, “CTA”) so they load after the viewport is idle or when they enter the viewport.
2. **Keep the hero and navbar** in the initial bundle; defer the rest of the sections to reduce initial work.

---

## 6. Image and Asset Best Practices (General)

### Mistake
- Hero images are **CSS backgrounds**, so they don’t get **native lazy loading** or **fetchpriority**. The first hero image is the LCP but is not marked as high priority.
- No **responsive image** strategy (e.g. smaller image for small viewports) for hero assets.
- Possible **missing image optimization** in the build (no automatic WebP/AVIF, no resizing).

### Impact
- Wasted bandwidth on large images on small devices; LCP image not prioritized by the browser.

### Fixes
1. **Preload the LCP hero image** (see §1) so the browser prioritizes it.
2. **Optional:** Use an `<img>` with `fetchpriority="high"` and `decoding="async"` for the first hero image (with CSS to make it a full-bleed background), and keep the rest as backgrounds or deferred.
3. **Responsive hero:** use `image-set()` or `<picture>` with different sizes so mobile gets a smaller file.
4. **Build pipeline:** add image optimization (e.g. WebP, resizing) for `assets/bg/` so deployed files are smaller.

---

## 7. Perceived Performance and UX

### Mistake
- If the hero is empty or blank until images and fonts load, users see a **long empty or white screen** for up to a minute. There is no **skeleton**, **loading state**, or **progressive enhancement**.
- No **loading indicator** or **minimal shell** (e.g. logo + “Loading…” or a low-quality placeholder) while the main content loads.

### Impact
- **Perceived load time** feels much worse than necessary; users may think the site is broken.
- **Bounce rate** and **engagement** can suffer.

### Fixes
1. **Skeleton or placeholder for the hero**: show a gradient or low-resolution placeholder (or a tiny inline SVG) immediately, then replace with the real image when loaded.
2. **Show text and CTA early**: ensure headline and primary button are not hidden by font loading (use `font-display: swap` and safe fallback fonts).
3. **Optional loading indicator**: a small, non-blocking indicator (e.g. top progress bar or spinner) until FCP or LCP is reached, then remove it.

---

## 8. Metrics and Monitoring

### Mistake
- Relying only on “1 minute to load” or “688 ms System (self)” without breaking down **where** time is spent (network, script, style, layout, paint). Without measurements, it’s hard to know if the main issue is images, JS, or fonts.

### Impact
- Optimization efforts may target the wrong area; regressions are hard to detect.

### Fixes
1. **Measure in production**: use **Core Web Vitals** (LCP, INP/FID, CLS) and **Chrome DevTools Performance** (record load, look at Network, Main thread, and “System (self)”).
2. **Identify the bottleneck**:  
   - Long **network** for a few URLs → image/asset size and preload.  
   - Long **script** or “System (self)” → JS bundle size and unnecessary work (e.g. unused HeroImageSlider).  
   - Long **style/layout** → CSS size and complexity.
3. **Set budgets**: enforce **bundle size** and **image size** in CI (e.g. Angular budgets, Lighthouse) so regressions are caught early.

---

## Quick Checklist (Priority Order)

| Priority | Area                    | Action |
|----------|-------------------------|--------|
| P0       | Hero images             | Optimize size/format; preload LCP image (`hm2`); defer other hero images. |
| P0       | Fonts                   | Add `display=swap`; consider preload or self-host. |
| P1       | JS                      | Remove unused `HeroImageSliderComponent` from home. |
| P1       | Below-the-fold          | Use `@defer` for sections after the hero. |
| P2       | CSS                     | Reduce home SCSS size; remove dead code. |
| P2       | UX                      | Add hero skeleton/placeholder and ensure text shows early. |
| P3       | Monitoring              | Measure LCP/INP/CLS and use Performance panel to validate fixes. |

---

## Summary

The **~1 minute load** is most likely driven by:

1. **Heavy, unoptimized hero images** (four large JPGs loaded up front) and no LCP preload.
2. **Render-blocking fonts** delaying first paint.
3. **Unnecessary JS** (unused hero slider component) and possibly **large CSS**, adding to main-thread and “System (self)” time.
4. **No progressive loading or skeleton**, so the wait feels long and the page feels unresponsive.

Addressing hero images and fonts first, then trimming JS/CSS and deferring below-the-fold content, should significantly improve load time and Core Web Vitals. Use the checklist and Performance/Network panels to verify each change.
