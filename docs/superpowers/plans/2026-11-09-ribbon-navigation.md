# Ribbon Navigation Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task after the design direction is accepted. Steps use checkbox syntax for tracking.

**Goal:** Translate the supplied Social Conclave posters' stretched colour trails into a responsive, animated navigation bar that belongs to the continuous landing page.

**Architecture:** Keep native section anchors and the existing active-section tracking. A decorative SVG ribbon occupies a separate strip below desktop labels; a small animation controller interpolates its gathering point between measured label centres. Mobile uses a disclosure panel and a static ribbon accent, with a brief opening animation.

**Tech Stack:** Existing React/Vite, CSS, inline SVG, ResizeObserver, requestAnimationFrame. No new animation dependency.

**Spec:** The design proposal below, based on the three poster references supplied in this chat. Dimensions, palette, timings and label shortening are proposed design decisions, not previously approved requirements. Scope is planning only until implementation is requested.

## Design proposal

The references show pixel-stretch-like trails: many parallel coloured bands, varying widths, dark separators, highlights, curved direction changes and pinched gathering points. Preserve that structure at navigation scale. Do not reproduce the poster's full texture density or photographic subject: those would obscure a small interactive control.

### Composition

Use a solid warm-white navigation surface, navy text, a small Conclave emblem/wordmark at left, and links at right. Start near 76px high on desktop; compact to 64px after leaving the hero. Use a subtle bottom border and at most a 6px corner radius. Header is sticky and remains the same width; no capsule, blur, translucency or glow. Use the page's horizontal gutter alignment.

Reserve approximately 16px of the header for the ribbon below the link row. Its thin tail runs under the navigation; around the current label it fans into an approximately 60–85px wide, 10–12px high shallow arc, then pinches back into a 3–4px band. The arc is decorative and never crosses letters or hit targets. There is only one ribbon and one gathering point. Keep a simple navy underline on the active label as a stable reading cue.

The existing floral hero remains prominent; this ribbon introduces a visual connection to agenda artwork without competing with the headline. Use the same solid header surface over both hero and content initially, avoiding abrupt palette changes as the header crosses sections.

### Colour and texture

Prototype with six dominant bands: deep navy #192F61, teal #59868D, pale aqua #C1DDE0, ivory #F2F0DF, muted gold #D4A345 and lavender #B7A0E7. Add four to six narrow dark/light threads at controlled opacity. These are starting values informed by the site and references, not sampled colour measurements.

Keep ivory, navy and muted tones dominant. Gold/aqua supply small highlights. Preserve individual bands, rather than flattening them into one rainbow gradient. Build crisp vector strips with a slight width variation; no noise filters or expensive blur. Judge texture at normal screen size, not only zoomed in.

### Motion states

| State | Behaviour |
| --- | --- |
| Hero / before first tracked section | Thin resting ribbon. No active section claim until first section reaches the reading line. |
| Section enters reading line | Gathering point moves to that label; leading bands move first, trailing bands catch up over roughly 40–70ms. Total transition about 360–450ms. |
| Hover or keyboard focus | Label underline draws from centre in 160–200ms; optional 1px lift. Active ribbon remains with the actual section. |
| Link click | Native smooth anchor navigation. Ribbon follows the clicked destination while scrolling, then reconciles with observed section. Cancel the temporary destination if user interrupts scrolling. |
| Fast scroll / rapid clicking | Retarget the current animation from its current position; never queue animations. |
| Scrolling upwards | Reverse the directional bend naturally; no reset to the first item. |
| Idle | Ribbon rests completely. No constant shimmer, wobble or cursor chasing. |
| Reduced motion | Immediate position changes, no delayed bands or morphing; anchor scrolling uses existing reduced-motion rules. |

The motion should suggest flexible printed strips being drawn toward the next label. Avoid liquid deformation, spring overshoot, or a stretchy rounded selection background. The design's character comes from the band texture and changing curve.

### Mobile and intermediate widths

At the width where brand plus links no longer fit comfortably (start with 820px, then tune with actual measurements), show the emblem/short name at left and a 44px minimum Menu + control at right. A solid panel expands below the header. Labels form a vertical list with generous targets, using existing section names or the proposed shorter About/Experience labels if accepted.

Plus rotates into a close icon in 180ms. Panel opens in approximately 240ms; links may reveal in a short 25ms stagger. A ribbon along the panel's lower edge draws in once on opening. Active row uses an underline or small coloured mark; do not squeeze the horizontal moving ribbon into a narrow screen.

Close on selection, Escape, or outside interaction; restore toggle focus on Escape. Hide closed links from focus/accessibility tree. Use a nonmodal disclosure, not a dialog: allow ordinary page scrolling and do not trap keyboard focus. Close the mobile disclosure when switching to desktop layout.

## Global constraints

- Preserve one continuous landing page, including Contact; links remain native #section anchors.
- Existing content, registration action and contact details remain available.
- Solid surface, no backdrop-filter or glass treatment.
- Decoration has aria-hidden=true and pointer-events:none.
- Maintain visible focus indicators and aria-current for active navigation.
- Use 44px minimum interactive targets; check text contrast at 4.5:1.
- Motion respects prefers-reduced-motion, including changes to that preference during the session.
- Preserve unrelated user changes and the existing package-lock change.
- No new package dependency; no constant animation loop when resting.

## File map

- Modify src/components/layout/Header.jsx: header composition, disclosure state, active section and anchor intent handling.
- Create src/components/layout/header.css: all new header styles, breakpoint, focus and motion states.
- Create src/components/layout/NavigationRibbon.jsx: SVG bands and element measurement integration.
- Create src/components/layout/navigation-ribbon.js only if geometry/controller logic merits extraction: deterministic geometry and bounded interpolation.
- Modify src/features/landing/data/navigation.js only if shortening labels to About and Experience is accepted; preserve IDs.
- Clean obsolete header selectors from src/styles/site.css, src/features/landing/page-motion.css, story-page.css, reading-rhythm.css and sections/floral-hero.css as found during implementation. Preserve unrelated rules; avoid another stack of conflicting overrides.
- Update README.md briefly with navigation behaviour only after implementation.

## Review focus

1. Fonts loading or viewport resizing must not leave the ribbon under the wrong label.
2. Rapid clicks and interrupted smooth scrolling must not leave a false active marker.
3. Closed mobile navigation must not retain keyboard-focusable links.
4. Direct anchors, browser history and the last Contact section must continue to work.
5. Reduced motion, zoom and missing browser scroll-end support must degrade predictably.

## Task 1: Establish solid responsive navigation

- [ ] Record current desktop/mobile screenshots and working anchor behaviour before edits.
- [ ] Replace header presentation with a dedicated stylesheet; remove superseded glass/outline selectors.
- [ ] Preserve section anchors, add the desktop layout and accessible mobile disclosure.
- [ ] Verify all links, 320/390/768/820/1024/1440px widths, 200% zoom, keyboard focus, Escape/outside closing and resizing while open.
- [ ] Check that the header does not cover anchor targets; align scroll-padding-top with maximum sticky height.

## Task 2: Build the ribbon at rest

- [ ] Prototype one static curve in NavigationRibbon.jsx with 6 primary bands plus fine separators.
- [ ] Measure active link centres relative to the ribbon container; recalculate via ResizeObserver and after fonts settle.
- [ ] Keep the arc and bands within the reserved strip, with a stable underline independent of decoration.
- [ ] Review close-up and full-page screenshots over the blue hero, cream sections and lavender Contact section. Check legibility and that the effect reads as layered trails.

## Task 3: Add controlled motion and section tracking

- [ ] Add meaningful behavioural checks for interrupted navigation and the last section before implementing the controller.
- [ ] Animate a normalized centre/width/bend state; derive all paths from that state. Reuse constant SVG path structure.
- [ ] Use one requestAnimationFrame loop only while interpolation runs; avoid DOM layout reads in each animation frame. Cancel on unmount and finish at rest.
- [ ] Temporarily track clicked destination; clear intent on wheel/touch/navigation keys, completion or bounded fallback timeout. Preserve native link behaviour including modified clicks.
- [ ] Test rapid reversals, long jumps, manual scroll interruption, direct #contact loading and browser back/forward. Verify visual and aria-current agreement.
- [ ] Test reduced-motion preference and paused/background-tab recovery. Profile scrolling on a throttled device; simplify decorative strands if frames are missed.

## Task 4: Visual and production acceptance

- [ ] Verify hover and focus treatments, mobile panel timing and all focus/close paths.
- [ ] Compare full-page screenshots at desktop/mobile sizes; include a brief screen recording for motion review, since screenshots cannot validate animation feel.
- [ ] Run npm run check and git diff --check. Check browser console for runtime errors and horizontal overflow at supported widths.
- [ ] Refresh graphify with graphify update . and inspect final diff for unrelated changes.
- [ ] Present the local preview and summary. Commit/push only if requested.

## Acceptance standard

Navigation feels calm at rest and recognizably derived from the poster trails while moving. Text stays readable; active section remains obvious without colour or animation alone. The continuous homepage, mobile usability and all existing anchors work. Final effect is validated visually rather than judged only by successful compilation.

## Implementation record

Implemented inline after user approval. Existing labels retained. New header uses its own CSS classes so historical glass selectors cannot affect it; removing unrelated unused legacy styles is deferred. Ribbon uses six vector strips with separator strokes and directional band offsets. Mobile reuses the decorative ribbon at the panel edge. Reserved masthead space protects organiser logos. Observer measurement runs after parent refs attach. No dependency added.

Validation: production lint/build/asset smoke checks; browser checks at 320, 390, 768, 820, 1024 and 1440px; active anchors, mobile disclosure, Escape/focus restoration, reduced motion and runtime exceptions. Motion frames captured locally for review. Existing lockfile and machine-local hooks excluded from initial push.

Final design follows subsequent feedback: centred desktop labels, rounded translucent header, enlarged ribbon and five explicit six-band palettes (Conclave, Agendas, Experience, FAQs, Contact). Both rendered SVG fills and bar tint transition over 650ms. Palette selection follows the active navigation section rather than sampled card backgrounds. Browser verification confirmed five distinct rendered palettes and intermediate colour interpolation.
