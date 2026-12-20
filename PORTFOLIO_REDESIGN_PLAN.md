# Portfolio redesign plan

## Approved direction
**A. Viewport** (approved), with the hero **revised** (see "Hero direction v3" below). Type-led, editorial, no device mockups. Portrait photo is used in About only.

Palette (mandatory, about 80 / 15 / 5): charcoal `#121212`, cream `#F5EBDD`, orange `#FF5A36`. Fonts: Geist and Geist Mono (OFL, self-hosted via Fontsource).

## Hero direction v3 (current, supersedes the drag-to-resize hero)
Personal-brand introduction instead of a capability pitch.
- **Content:** "Hello, I'm" (small), **Narasimha Odugu.** as the oversized element with a subtle orange full stop, and "Mobile App & Web Developer" below. Nothing else: no summary, stats, buttons or scroll indicator.
- **Navigation:** part of the hero composition. Text only (Work, Experience, About, Contact, Resume) at the top right, no name or logo, no background, border or container. It scrolls away with the hero. After the hero it returns as a fixed, text-only bar that hides while scrolling down and shows when scrolling up, so it never duplicates the hero version.
- **Eclipse Reveal:** the hero stays pinned while the next section rises over it. That section's top edge is a wide curved surface with a thin, softly lit orange rim. It covers the name and designation progressively and reveals the Expertise section as the surface itself (a real occlusion, not a crossfade). The hero content drifts up and dims slightly under it. Native scroll only. Reduced motion: no drift or dimming.
- **Expertise section** (new, replaces the capability copy that used to live in the hero): an editorial two-part composition, Mobile and Web, using only what you listed (React Native and React, Android and iOS, TypeScript and JavaScript, native integrations, Firebase, end-to-end work, App Store and Google Play submission, build and release automation, open source) plus the Spring Boot backend from your existing portfolio.
- **Removed from the hero:** drag-to-resize edge, reset, light trail, intro paragraph and button. The cursor-following ember light stays, very subtle.
- **Note:** an earlier "Eclipse Reveal" was never built; this is its first implementation from the brief.

## Design decisions
- One charcoal canvas. Light theme is visually disabled (the toggle still exists but has no effect). **Awaiting approval to remove the toggle** (planned for Stage 4 with the new nav).
- Cream is the primary action colour. Orange is rare: focus rings, one accent action per view, small lighting moments.
- Motion: CSS for simple transitions, framer-motion (already installed) for choreography. No GSAP, no smooth-scroll library. Native scrolling is never hijacked.
- Durations: micro 180ms, UI 320ms, reveal 700ms, signature 1100ms.
- No decorative rules, numbered labels, uppercase eyebrows, card trios or glow on components.

## Tokens (all in `src/index.css`, mirrored in `tailwind.config.ts`)
- Colour: `ink`, `ink-raised`, `ink-surface`, `line`, `cream`, `cream-soft`, `cream-muted`, `ember`, `ember-hover`, plus shadcn semantic names.
- Type scale: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lead`, `text-small`, `text-mono` (fluid clamp sizes with tracking and line height).
- Layout: `--gutter`, `--section-y`, `max-w-page`, `max-w-measure`; breakpoints are Tailwind defaults plus `3xl` (1920px).
- Motion: `--dur-*`, `--ease-*` in CSS; `src/lib/motion.ts` for framer-motion.
- Dev-only reference: http://localhost:8080/design-system (not in production builds).

## Stages
| Stage | Status |
|---|---|
| 1. Audit | Done |
| 2. Art direction | Done, Direction A approved |
| 3. Design system foundation | Done |
| 4. Navigation and hero | **Revised (hero v3), awaiting review** |
| 5. Remaining sections | Done, awaiting review |
| 6. Illustrations and atmosphere | Done, awaiting review |
| 7. Motion | Done, awaiting review |
| 8. Responsive and accessibility | Done, awaiting review |
| 9. Critique | Done, awaiting review |
| 10. Production verification | Done |

## Stage 3: changed files
- `src/index.css`: rewritten (tokens, base styles, focus, reduced motion, legacy helpers remapped).
- `src/App.css`: removed Vite template styles, including the `#root` padding and `text-align: center` that constrained the whole site. Kept `.disabled-button`.
- `tailwind.config.ts`: brand colours, alpha-aware semantic colours, type scale, spacing, durations, easings, `3xl` screen.
- `index.html`: removed Google Fonts links; added `theme-color` and `color-scheme`.
- `src/components/ui/button.tsx`: new variants (default cream, accent, outline, ghost, link).
- `src/lib/utils.ts`: `cn` now knows the custom type scale (otherwise `text-small` wiped colour classes).
- New: `src/lib/motion.ts`, `src/components/primitives/{Container,Section,SkipLink}.tsx`, `src/pages/DesignSystem.tsx`.
- `src/App.tsx`: dev-only `/design-system` route.
- `package.json` and `package-lock.json`: added `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. npm also removed stale `lovable-tagger` entries from the lockfile.

## Validation (Stage 3)
- `npm run build` passes. `tsc` passes. New files lint clean.
- `npm run lint` still reports 11 errors in 5 files that I did not touch: `ui/command.tsx`, `ui/textarea.tsx`, `tailwind.config.ts` (`require`), and two `ui/blocks` components.
- Checked in the browser: Geist and Geist Mono load, body colours are exact brand values, the old sections render on the new palette, buttons readable.

## Stage 4: navigation and hero
- `src/components/Navigation.tsx`: rewritten. Text wordmark, four links (Work, Experience, About, Contact) plus Resume, scroll-spy active state with a sliding indicator, transparent until scrolled, full-screen menu sheet on mobile with focus trap and 44px targets.
- `src/components/HeroSection.tsx`: rewritten. The headline "Mobile. Web." lives in a frame that is a real responsive container. The orange edge is a drag handle (pointer, touch and keyboard: arrows, Home, End). Type scales with the frame and reflows from stacked to one line. Intro: words reveal under a mask, then the frame opens from 288px to full width. Reduced motion: final state, no intro.
- `src/pages/Index.tsx`: skip link added, `main` has an id, theme state removed (the light/dark toggle is gone with the old nav).
- `index.html`: new title, meta description and Open Graph tags.
- `src/components/ui/sheet.tsx`: close button enlarged to a 44px target.
- `src/index.css`: `scroll-margin-top` on sections so anchors clear the fixed nav.
- Old `ui/blocks` (GooeyNav, Stack, CircularGallery) are no longer used by the nav; deletion waits for approval.

### Stage 4 refinement (hero v2)
- Removed the boxed frame. Headline, intro and button are one open column; a thin orange edge with a small hollow handle sets its width.
- Three layouts (mobile under 560px, tablet 560-899px, desktop 900px and up) with type scaling by container width. Layout changes glide using a small FLIP animation.
- Added: Reset (appears once the width changes), live "Layout · width" readout, cursor-following ember light (mouse only), curved light trail that draws on load and carries a bright segment as you scroll, text-roll hover on the button, grow-in underline on nav links.
- Reduced motion: opens at full width, no intro, no glide, static light and trail. Handle still works by pointer, touch and keyboard.

## Stage 5: remaining sections (awaiting review)
Editorial, left-aligned, hairline dividers, no cards, badges, gradients or icon tiles. Shared `Reveal` and `SectionHead` primitives.
- **About:** portrait (existing photo) beside three short paragraphs. Removed the invented stats (coffee, clients), the project count and the generic "what I bring" list.
- **Skills:** a typographic list by group (Mobile, Frontend, Backend, Data, Tools). The circular image gallery was removed from the page.
- **Projects:** two featured projects as alternating image and text rows, then a "More projects" list. Plain text links, shown only where a URL exists. **Placeholder images:** IndusAyush Mobile, Weather App and IndusAyush Landing Page use Unsplash stock photos until real screenshots arrive (marked `placeholder` in the data, with empty alt text).
- **Experience / Education:** period on the left, details on the right. Certifications as a simple list.
- **Contact:** large "Let's talk.", contact details and links, and an underline-style form. Formspree wiring kept; the button now disables while sending.
- **Footer:** copyright and Back to top only.
- **Content still needing you:** email address (current one looks like a placeholder), IndusAyush domain (.com on Experience vs .in on Projects), the Interview Simulator link (removed; it pointed to a placeholder GitHub URL), real project screenshots, store links, open-source details.

## Stage 6: light illustrations (awaiting review)
One-colour line art in cream at low opacity with an orange edge, drawn once on scroll (`src/components/illustrations/Viewport.tsx`). Decorative only (`aria-hidden`); static under reduced motion.
- **Expertise:** a narrow and a wide abstract viewport frame above Mobile and Web, echoing the old drag-to-resize idea. Not device mockups.
- **Contact:** a thin orange trail above the form (hidden on mobile), echoing the original hero trail.
- Deliberately not added: illustrations in About, Skills, Projects, Experience or Education, where the photo, screenshots and type carry the section.

## Stage 7: motion polish (awaiting review)
Restrained, transform and opacity only, once per element.
- Section headings rise from under a mask (same language as the hero name); the lead line follows.
- Images are uncovered by a top-down wipe on first view (`ImageReveal`); the portrait also drifts a few percent inside its frame as you scroll. Project images scale slightly on hover.
- Form fields draw an orange line from the left on focus.
- Already in place: hero entrance, Eclipse Reveal, fade-and-rise blocks, hover rolls on buttons, nav underlines, line-art drawing.
- Reduced motion: every reveal renders in its final state, no parallax, no wipes, no transitions on the focus line.

## Stage 8: responsive and accessibility pass (awaiting review)
Audited in the browser pane; no code changes were needed.
- **Structure:** one h1, h2 per section, no skipped levels; header, two named navs (the floating one is hidden from assistive tech and the tab order until it appears), main, footer; skip link; every section labelled by its heading; no duplicate ids; no images without alt (decorative project placeholders have empty alt); every form field has a label; every link and button has an accessible name; external links use `rel="noopener noreferrer"`; `lang="en"`.
- **Contrast on #121212 / #222222:** cream 15.9 / 13.5, soft cream 8.5 / 7.2, muted cream 5.4 / 4.6, orange 6.0 / 5.1. All pass WCAG AA for body text.
- **Tap targets:** every link, button and field is at least 44px in one dimension (inline text links use the `.tap` helper).
- **Keyboard:** logical tab order (skip link, menu, project links, contact details, form, send, back to top); orange 2px focus ring confirmed.
- **Widths checked, no horizontal overflow:** 320, 375, 768, 812x375 landscape, 1024, 1920. Hero name fits on one line from tablet up and stacks on phones.
- **Reduced motion:** reveals, wipes, parallax, hero drift, line drawing and hover transitions are all gated on the reduced-motion preference. Not verified with a real OS setting (the browser pane cannot toggle it).

## Stage 9: critique (awaiting review)
Reviewed the whole page against the brief.
**Working well:** palette discipline (charcoal dominant, cream type, orange only for the full stops, the rim, focus and a few accents); one consistent editorial voice; the hero and Eclipse Reveal are distinctive; no cards, badges, gradients or mockups; the type scale carries the hierarchy.
**Fixed in this stage:** Contact was the same size as every other section; "Let's talk." is now display size with an orange full stop, echoing the hero name, so the page ends on a scale change.
**Open issues, most important first:**
1. Skills, Experience and Education share one pattern (heading plus hairline rows), so the middle of the page is repetitive. Real project screenshots and content will help; an optional change is a larger, image-led treatment for one of them.
2. Expertise and Skills overlap in content (Mobile, Web, React Native, React). Consider merging Skills into Expertise once real details arrive.
3. Three project images are stock photos; they read as placeholders until replaced.
4. The email, IndusAyush domain and store links remain unconfirmed.
5. Copy is thin where real facts are missing (open source, store apps, automation); the Expertise paragraphs rely on your earlier brief.
6. Nothing yet in the page signals "mobile app developer" visually beyond the line art; real app screenshots would do this best.

## Stage 10: production verification (done)
- `tsc` clean; `npm run build` passes (JS 496 kB, 161 kB gzip; CSS 83 kB, 14 kB gzip; fonts self-hosted).
- Lint: 11 errors and 7 warnings, all pre-existing and outside redesigned files (`ui/command.tsx`, `ui/textarea.tsx`, `tailwind.config.ts`, `ui/blocks`).
- Served the production build with `vite preview`: no console errors; all images load (including the Unsplash placeholders); Geist loads; no horizontal overflow; all in-page anchors resolve; no `#` or placeholder links; `/design-system` is correctly absent in production (404).
- `npm audit` (production deps) reports moderate and high advisories in dependencies; not addressed (a fix may need major upgrades). Review before deploying.
- Nothing committed, pushed or deployed.

## Stage 9 follow-up: breaking up the repetitive middle
- **Experience is now image-led** on tablet and desktop: a sticky image panel on the left crossfades as each role crosses the middle of the screen, with the role text on the right. On phones the image is hidden and roles stack as before. Both images are Unsplash placeholders (office, team); replace with real workplace or project photos.
- **Skills** now uses large type (group names at h2, tools at h3) so it reads at a different scale from Education.
- Education stays compact on purpose, as the quiet beat before Contact.

## Eclipse to Interface handover (implemented)
Text and layout unchanged. All motion is scroll-linked (framer-motion `useScroll`/`useTransform`), so it scrubs forward and in reverse; no pinning beyond the existing sticky hero, no scroll hijacking, no filters.
- **Eclipse (unchanged design):** the Expertise section rises over the sticky hero. The headline no longer has its own entrance: the advancing curve uncovers it.
- **Handover:** as the curve exits the top, the rim's halo fades to nothing and the rim line softens, while the Mobile column (already approaching) begins to light.
- **Mobile, then Web** (each with its own scroll window, Mobile first): frame outline draws; the orange edge draws top to bottom; interface lines and blocks draw in sequence; the heading and two paragraphs fade up by 10px in step; a soft ember glow rises while it draws and is gone once settled. Settles into the original static drawing.
- **Shared system:** one easing curve (`ease.out`) for every scrub; one edge weight (2px) for the rim and both wireframe edges; one glow strength and one ember colour (`lighting` in `src/lib/motion.ts`).
- **Reduced motion:** drawings, text and rim render in their final state; no glow; no motion.

## Eclipse and assembly corrections (implemented)
- **Eclipse geometry:** the surface now overlaps the bottom 17svh of the hero, so the thin orange edge is visible at zero scroll. It is an asymmetric, large-radius sweep: low and off-screen at the left, rising to and beyond the right edge, clear of the name and designation on desktop, tablet and phone. Fill and rim are the same path in one SVG, so they cannot drift apart; the same asymmetric curve covers the hero as you scroll.
- **Glow removed:** no radial gradients, halos or background tints behind the drawings; the expertise background stays charcoal throughout.
- **Precision stroke reveal:** strokes are drawn with SVG dash drawing (`pathLength`) in #FF5A36 (outline, interface lines and blocks, edge top to bottom), then once the drawing is complete every neutral stroke eases from orange to the original cream at 38% opacity. The orange edge stays orange, as in the original illustration. Mobile first, Web after.
- Shared: one easing, 2px edge on rim and drawings, one ember colour (`lighting` in `src/lib/motion.ts`).
- Reduced motion: final static drawings, no rim fade.

### Eclipse correction 2
- Curve reshaped to the reference: it now rises steeply from the bottom near the middle and eases out toward the right edge (convex shoulder), flat and off-screen at the far left so the edge stays smooth as it climbs. Overlap with the hero is 17svh on tablet/desktop and 8svh on phones, to stay clear of the designation.
- **Headline fix:** the surface fill used to extend 600 units below the curve and painted over the "For the phone in your hand..." headline (positioned SVG over static text). The fill now ends at the SVG's own bottom edge, so the headline is always visible.

## About redesign: Flowing Line Reveal
Photo and biography removed. Typographic section: "ABOUT ME" label, headline "I care about how things work." (orange full stop), a five-curve SVG on the left (centre line orange at 2px, four neutral lines at 1.25px) with the two-sentence description on the right, a hairline divider, and three principles in columns (stacked on phones). No cards, glow or photos.
One scroll-linked timeline (`useScroll` on the section; reverse-safe): label and masked headline, then the orange line draws left to right with the neutrals following, description, divider draws, principles stagger in. Same easing and stroke weights as the Expertise drawings. Reduced motion shows the finished static composition.

### Reveal fix: triggered, not scrubbed
The scroll-scrubbed headline and line animations were hard to perceive (they only moved while scrolling and finished almost at once). Titles and About now use **scroll-triggered, time-based reveals** that play at a steady pace once the element enters view, at any scroll speed:
- Expertise and About headlines: words rise one by one from under a mask (`MaskedWords`; full sentence kept for screen readers). About's full stop fades in last.
- About: orange line draws first (about 1.9s), the four neutral lines follow in sequence, description fades up, divider draws, principles stagger in.
- Expertise drawings stay scroll-scrubbed with the Eclipse. Reduced motion renders everything in its final state.

### Master line: About into Technologies
One continuous orange stroke (`src/components/flow/FlowProvider.tsx`) now runs from the About drawing, down past the description and principles, through the Technologies headline, down the centre gutter and ends on the closing rule. Skills was replaced by the Technologies section (`EcosystemSection.tsx`, six groups from the tools already on the old portfolio).
- The path is built from the live layout (DOM markers), measured with `getTotalLength()`, and sampled into a monotonic scroll-to-length table. Fast scrolling and reversing therefore always agree with the line.
- Every reveal (neutral lines, description, divider, principles, Technologies label and headline, each category's number, masked heading and list, closing rule) is a function of the drawn length versus a path milestone. Nothing has its own viewport trigger or delay. Reverse scrolling retracts content as the line retracts past its milestone.
- Desktop and tablet route the line right then down the centre gutter between the columns; phones run it down the right edge. Milestones are rebuilt on resize and font load.
- Reduced motion: whole line and all content shown statically.
- Check run: 55 scroll positions on desktop, no element visible before the line tip had reached it; screenshots at tablet and phone.

### Product gallery and archive
Selected Work and More Projects replaced by an editorial gallery (`ProjectsSection.tsx`, `projects/`) and an archive (`ArchiveSection.tsx`). All text, tech lists and URLs live in `projects/projectsData.ts`; gallery cards show a short summary with the full original description under "About this project".
- The master orange line continues from Technologies, curves left and settles just above "SELECTED PROJECTS". The label stays hidden until the line has fully arrived; headline and description then follow (milestones sit beyond the line's end, using a short virtual tail in the scroll table). The line is not extended past the intro.
- Gallery: IndusAyush Mobile (about 60% width, left), UltraClips (portrait crop, right, dropped lower), IndusAyush Web (landscape, information beside it). Tablet reduces the offsets; phones are one column.
- Each project has its own scroll range: vertical mask on the image with a 4% internal drift, then number and category, masked title, summary, technologies and links, always after the image starts. Hover (pointer devices only): image scale 1.025 and the arrow moves diagonally and turns orange.
- Archive rows: number, thumbnail, name, summary, technologies, category and links, with drawn dividers and masked names.
- Imagery: real screenshots for UltraClips, IndusAyush Web and Wikipedia. **No usable screenshots exist** for IndusAyush Mobile, Weather App or the Landing Page, so those show neutral outlined placeholders ("Screenshots to be added"), no invented UI. The unsplash stock photos are gone. Images are lazy-loaded with width/height reserved; the PNGs are not yet recompressed (about 300-450 KB each).

### Gallery reveal revision
The scroll-scrubbed project reveals were too short to notice, so they are now scroll-triggered and time-based (about 1.25s). Each image has its own directional wipe: IndusAyush Mobile left to right, UltraClips bottom to top, IndusAyush Web horizontally left to right. Image drift and hover image-scaling were removed (hover now only moves the arrow and turns it orange). Information (number and category, masked title, summary, technologies and links) starts only after its image has been triggered and the text is itself in view.

### More Projects: Floating Typography Wall
Archive rows replaced by a typography wall (`ArchiveSection.tsx`, `projects/WallProject.tsx`). Label MORE PROJECTS, headline "Always building.", "Beyond the featured work." Projects come from the existing archive data (nothing duplicated from Selected Projects); no cards, thumbnails, dividers or badges.
- Alignment is purely by index: even = left and solid, odd = right and outlined, so any number of projects works. Verified temporarily with 10 projects (then restored): alternation continues and the exit curve follows the real last project.
- Two orange curves only (1.25px, rounded ends, non-scaling stroke, drawn with `pathLength`): an entrance that draws before the label, and an exit that draws after the final project. Label, headline and supporting text are gated behind the entrance curve's progress.
- Each project owns its viewport-relative progress (lightly spring-smoothed so wheel notches stay continuous) and is readable before it reaches mid-screen: number and category, title from under a mask, technologies, then only the links that exist.
- Outlined titles use a stroke painted under a background-coloured fill, which hides the variable font's overlapping-contour marks and lets hover and focus-within fade the fill to solid cream. Links: arrow moves 4px diagonally, thin orange underline, 250ms.
- Dev note: Tailwind's dev watcher once served a stale stylesheet after new arbitrary classes; touching `src/index.css` regenerated it. A fresh build is unaffected.

### Experience: Career Staircase
Replaced the image-and-list layout (Unsplash photos removed). Data lives in `experience/experienceData.ts`, now chronological (earliest first); text, links and tech lists are unchanged. Adding a role means adding one entry.
- `experience/stairs.ts` computes everything from measured card sizes: x position (one card-width plus gap per role), elevation (a step derived from average card height), the single orange path (platform, riser, platform...), camera anchors per role, the scroll timeline (intro, dwell, move lengths from real travel distance) and reveal and line-draw milestones. Nothing is hardcoded for the current two roles; scroll length grows with the data.
- Camera mode (tablet and desktop): a tall wrapper gives native scroll distance, a sticky stage keeps the heading fixed on the left (top on tablet) while the canvas translates right and up. The line reaches a role before its content (number, dates, masked title, company, contributions, technologies, links) starts; all of it reverses with scroll.
- Phones: the sideways swipe was removed (people scroll vertically and would miss the second role). Phones use a vertical staircase on ordinary scrolling: each role steps in further than the last, joined by one stepped orange line that draws as each role scrolls in.
- Stack mode (also used for reduced motion, a single role, or roles too tall for the stage): the same vertical staircase, shown statically when motion is reduced. An error boundary also drops to this if the staircase fails.
- Verified in browser: 1440 desktop (start, mid-move, final role fully visible just before release), 820 tablet, 375 phone, and temporarily 5 roles (scroll length grew to about 5700px, last role fully inside) and 1 role (no sticky). Reduced motion not testable in the pane.

### Education and certifications: The Foundation
One section (`EducationSection.tsx`, data in `education/educationData.ts`). Label EDUCATION & CERTIFICATIONS, headline "Built on foundations.", an asymmetric academic block (outlined 2023, 2020 — 2023, GRADUATED; ACADEMIC FOUNDATION, degree, field, school, location, GPA 7.6 / 10), an orange foundation stroke, and a CONTINUOUS LEARNING / CERTIFICATIONS index. No cards, icons or images. Certification rows only show a "Certificate" link when an entry has a real `url` (none do today).
- Transition: the Experience section publishes where its final step really ends (`experience/stairEnd.ts`: the end of the last platform in the sticky layout, or the bottom of the last vertical line in the phone list). Education continues that stroke with straight segments (down, across, down to the label), drawn with scroll. Nothing reveals until it arrives; if the end point cannot be measured, content shows after 1.5s.
- After arrival: label, masked headline, supporting line, masked year, degree, details; then the foundation stroke draws (about 1.1s); only after it completes does each certification reveal, independently, as it enters the viewport. Reverse scrolling retracts the top block.
- Verified in browser: desktop transition and sequence, 820 tablet (fixed a clipped year by sizing it to its column), 375 phone, and temporarily 8 certifications (index grew, link appeared only for the entry with a url). Reduced motion not testable in the pane.

### Contact and footer: Orange Eclipse (redesigned, compact)
First version (full orange flood, oversized type) was rejected as too big and not premium. Replaced with a restrained version in the Hero's own language: the section stays charcoal, and a large dark disc with a fine ember rim and soft rim glow rises behind the content as the section scrolls into view (transform and opacity only, scroll-driven, reversible, nothing pinned, behind all content, never takes input). Orange stays a ~5% accent.
- Compact layout: label THE NEXT CHAPTER, "Let's talk." capped at 3.75rem, short line of copy, contact details as hairline-divided rows (email, phone, location), small social links; the form sits in a subtle raised panel with underline fields, a 3-row message and a compact cream send button. Single real form; validation, Formspree submission, loading and toast behaviour unchanged.
- Footer: slim row with a small outlined name, the year and Back to top.
- Reduced motion: the disc is static (no scroll transform).
- Verified in browser: desktop mid-scroll and final, 820 tablet, 375 phone (no overflow), typing keeps focus. Not tested: reduced motion, a real Formspree submission.

### Compact pass (whole site except Hero)
User feedback: every section except the Hero felt long, with oversized type. Shrunk the shared scale in `index.css` (display 11 to 6.25rem max, h1 5.5 to 3.75, h2 3.5 to 2.375, h3 2 to 1.5, lead 1.5 to 1.1875) and `--section-y` (10 to 6.5rem max); scaled all section margin, padding and gap clamps by 0.65; trimmed the outlined years (Education, Experience) and the More Projects wall titles; tightened the staircase scroll timeline (intro 0.4vh, dwell 0.35vh, moves 0.45 to 0.9vh). The Hero's `text-lead` and `text-h3` lines are pinned to their old sizes so the Hero is unchanged. Desktop page height 14,000px to 11,370px (about 19% shorter). Removed the unused `ui/blocks/*` (CircularGallery, GooeyNav, Stack; no references).

### Second compact pass and Education render fix
Feedback: Education rendered late (blank until the entrance line finished, then about 3s to assemble) and the other sections still felt loose compared with Contact. Education now shows as soon as the section is entering view even if the line has not finished (`near` trigger), the line budget is 0.4vh, and the sequence is about 1.5s total; its spacing is tighter. Second 0.75x scale on all section spacing clamps, `--section-y` max 5rem, fixed gaps reduced (About, Technologies, Expertise), Projects images in smaller columns (mobile 6 cols at 16:10, UltraClips 3 cols square, web 7 cols). Desktop page height is now about 10,490px (from 14,000px).

### Hover system
Replaced the browser underline and 2px arrow nudges with a shared system (`index.css` + `primitives/Hover.tsx`): `.ul-draw` underline that wipes in from the left and leaves to the right (hairline at rest, ember on hover), `Fly` arrow that exits up-right while a second enters from below-left, `Roll` label that rolls up and is replaced, and `.pill` buttons whose ember fill rises from below with a curved top that flattens. Round 2 (feedback: links still plain, button text should be white): every text link now combines all three effects (text rolls up into an ember copy, ember underline draws in, arrow flies out in ember); the Send button's rolled label and arrow are white (`--roll-to: #fff`) on the ember fill. Note: white on #FF5A36 is about 3.3:1, fine for the 14px medium label as decorative hover state but below AA for normal text; the resting state (charcoal on cream) is AA. All are triggered by `.hover-host` on hover and keyboard focus, use transform only, 600-650ms expo easing, and are disabled under reduced motion (colour changes remain). Applied to the nav (Roll), Resume, contact links, socials, Send message, footer, project links, wall links, experience links, certificate links and "About this project". Mobile menu rows slide 8px on hover.

### Experience: vertical timeline (replaces the staircase)
User feedback: no horizontal stepper on web either; a premium vertical timeline across mobile, tablet and desktop. The sticky camera staircase (`Stair.tsx`, `stairs.ts`) and phone staircase were removed. Now one responsive timeline: a spine on the left (hairline track, ember fill that grows with page scroll via `useScroll` + spring), a node per role that fills ember as it arrives (the current "Present" role gets a soft halo), roles rise in as they enter view, each role laid out as number/dates/title/company beside description/achievements/tech from `md` up and stacked on phones. On `lg` the heading sits in a sticky left column; on tablet and phone it is above the timeline. Nothing is pinned or hijacked. Education's entrance line still continues from the bottom of the spine (`stairEnd`). Experience section height is about 940px on desktop (was about 2,450px scroll).

### About, Technologies, Projects, More Projects (simple and premium)
Feedback: the first modern pass (tables, rows, pills, stacking panels, ticker) was too heavy and structured. Rebuilt around one idea per section, no boxes, rows or tags; same palette and copy, nothing invented:
- About: editorial manifesto. Two columns from `lg` (about 55/45, static hairline between): Think. / Build. (outlined) / Refine. stacked with progressive indents, sized from the column width (`cqw`, capped 9.5rem) so Refine. always fits; right column has the statement and MY APPROACH with two numbered principles. Stacks below `lg` with small offsets. Scroll-progress mask reveal with overlapping stages (motion values, light spring, no sticky/lines). Real `h2` text, no duplicated accessible text. Corner eclipse accents from the reference were not added (reference not visible to me).
- Technologies: "From code to release." then three full-bleed surfaces (Create on #242220, Integrate on cream #F5EBDD with dark ink, Ship on #2A2723), two columns about 45/55 from `lg`, stacked below. Headline sized from its column (`cqw`) so Integrate. fits at 320px. Faint 4% background numbers. Every tool is plain visible text (no hover/tabs/dimming); each layer reveals once on its own viewport trigger. Ship's Fastlane, EAS, TestFlight, Vercel, Build automation and Release management were added at the owner's request (not in the old data). React Query and SWR from the brief are still NOT shown pending confirmation; Redux was kept. Type and padding were scaled down after the owner viewed it on a very wide screen.
- Projects: sticky index beside a scrolling gallery (`projects/Gallery.tsx`). On `lg+` the project's number, category, title, description, stack and links stay on the left and swap when the next image crosses the middle of the screen (IntersectionObserver, one state change per project); large uncropped images on the right with directional wipes. Below `lg`: image then caption, stacked. No timer, hover or hidden content. Replaced the auto-advancing showcase.
- More Projects: plain stacked entries; a project with a live site has its title as the link (underline-free, ember on hover, arrow flies); source link only where it exists.
Removed with the first pass: `flow/*`, `FlowLines`, `FeaturedProject`, `WallProject`, `useSmoothScroll`, the marquee CSS. Masked headlines trigger `whileInView` on the parent. Desktop page height about 8,900px.

## Known leftovers (intentional until their stage)
- `ui/blocks/*` and the unused shadcn components are still in the repo (delete once approved).
- Old sections still use their old layouts, on the new palette.
- The 375px horizontal overflow, wrong hero alt text and missing meta tags are fixed. Remaining sections still need their own responsive pass in Stage 8.

## Open questions for the owner
1. Open-source packages: names and links. Store links. What build automation and Firebase use is real.
2. Real mobile screenshots (Weather App, IndusAyush app). Optional: a better portrait.
3. Public email and phone. Resume file is current?
4. Remove the light/dark toggle? Remove the invented "coffee" and "clients" stats? Fix the `yourusername` Interview Simulator link? IndusAyush `.com` or `.in`?

### Brand mark
Owner-supplied `{N}` mark. `public/logo.png` (transparent, keyed from the black original) is shown top-left in the hero and floating navigation (links back to top). Favicons (`favicon.ico` 16/32/48, 32/192/512 PNG, `apple-touch-icon`) are the mark on the site charcoal #121212, linked in `index.html`.
