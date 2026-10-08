# Public portfolio redesign

Date: 2026-10-08

## Goal

Redesign the public portfolio at `/portfolio` into a dark editorial page with one lightweight 3D hero, and cut the JavaScript and data-loading cost of that page.

## Scope

In scope:

- `/portfolio` layout, navigation, hero, skills, projects, and footer presentation
- The `/` redirect, so it no longer waits on the database before sending the visitor to `/portfolio`

Out of scope:

- Login, dashboard, create-project, logs, Firebase, and posts pages
- API routes, Mongoose models, and database writes other than the non-blocking referer log described below
- Copy changes. Keep the current hero sentences, skill names, project fields, and social URLs
- New fonts. Keep Inter from `next/font`

Dashboard, login, and admin components stay on their current routes. The public page stops importing components that pull in Framer Motion.

## Architecture

`app/(pages)/portfolio/page.tsx` becomes a Server Component. It calls the existing `getProjects()` server action and passes the result into the projects section. The browser does not fetch the project list.

The page is composed of:

| Unit | Runtime | Responsibility |
| --- | --- | --- |
| `PublicNav` | Small client component | Anchor links and the mobile drawer. No Redux, cookies, Framer Motion, or scroll listener |
| `Hero` | Server Component | Headline, intro, and social links |
| `HeroStage` | Client component | Decides whether to load the canvas. Renders the CSS fallback until and unless the canvas is allowed |
| `HeroCanvas` | Client component, `next/dynamic` with `ssr: false` | One Three.js scene |
| `Skills` | Server Component | Static skill grid. Does not import `SkillBox` |
| `ProjectSection` | Server section plus one client dialog island | Cards from server data. Dialog does not import `InfoModal` or `ProjectBox` |
| `Footer` | Existing component | Copyright line. The public page root carries the `dark` class so the footer's current dark text color applies |

`app/(pages)/portfolio/layout.tsx` keeps `ReduxProvider` because dashboard routes use that layout. The public page does not read Redux.

The public page root sets an explicit dark background and the `dark` class. It does not use the theme toggle. Removing the toggle from this page does not change dashboard theme behavior.

## Visual design

Background `#07080d`. Primary text is near-white. Secondary text is zinc. The only accent is `#8b7cff`, used for the name, section eyebrows, focus, and hover borders.

Navigation is fixed, transparent, and separated by a 1px hairline. Links are About, Skills, and Projects. There is no dark-mode button and no Dashboard or Logout control. Those actions remain available on their existing URLs.

Hero fills about one viewport. From 768px upward it is two columns: text on the left, the 3D stage on the right. Below 768px the text stacks above a static gradient stage. The stage box has a fixed aspect ratio so the fallback and the canvas occupy the same space.

Hero copy stays:

- Eyebrow: `Software Engineer`
- Title: `Hi, I'm Rayden`, with Rayden in the accent color
- Second line: `A Web Developer`
- Body: `More than 3 years of experience in application design and development with below skills and tools. Let's chat with me for the cooperation.`
- Social links: the current LinkedIn, GitHub, and email URLs, drawn as outline icon buttons

Skills use the current labels and icons in a tight grid. Each cell is a 1px border on a surface slightly lighter than the page. Hover changes the border color only. Icon size is set with CSS, not `matchMedia`.

Project cards always show the image and name. Images use `next/image` with a `sizes` attribute and default lazy loading. More Info opens a dark dialog with the tag list and the description list, split on newlines the same way as today. Cards and the dialog do not animate on scroll.

The footer remains the copyright line.

## 3D scene

`HeroStage` loads `HeroCanvas` only when both are true:

- `window.matchMedia("(min-width: 768px)").matches`
- `window.matchMedia("(prefers-reduced-motion: reduce)").matches` is false

Otherwise it renders the CSS gradient and does not import Three.js.

The scene is vanilla Three.js. Do not add React Three Fiber or Drei. It draws about 600 points and a sparse set of line segments in white and low-opacity accent violet. The group drifts slowly. Pointer movement rotates it by at most about 0.15 radians. There is no solid mesh and no postprocessing.

The renderer caps pixel ratio at `Math.min(window.devicePixelRatio, 1.5)`. An `IntersectionObserver` pauses the animation frame when the stage leaves the viewport. On unmount the component cancels the frame, disconnects the observer, and disposes the geometry, material, and renderer.

## Data and failure

`getProjects()` stays the source of published projects. A thrown or empty result renders the rest of the page and one empty-state line in the projects section. There is no client loading spinner on first paint.

If WebGL setup throws, `HeroStage` keeps the CSS gradient.

The dialog opens only when the clicked id exists in the project list passed from the server.

`app/(pages)/page.tsx` calls `redirect("/portfolio")` without awaiting `dbConnect()` or `Logs.create()`. The referer log may start as a floating promise before the redirect. The redirect must not wait for it. The log write itself is unchanged aside from no longer blocking navigation.

## Verification

There is no project test runner. Check these in the browser and with `next build`:

- Desktop width at least 768px, motion allowed: the hero shows drifting points and lines, and the pointer moves them only slightly
- Viewport under 768px: the hero is the CSS gradient, and the document does not request Three.js
- `prefers-reduced-motion: reduce`: same as the narrow viewport, no Three.js request
- Anchor links scroll to About, Skills, and Projects
- More Info opens the matching project and can be closed
- A failed or empty project list still shows the hero and skills
- `/portfolio/dashboard` still renders its current UI
- `next build` succeeds, and `/portfolio` is not forced into a full-page client bundle by Framer Motion

## Files

Add:

- `components/portfolio/Hero.tsx` — server hero copy and social links
- `components/portfolio/HeroStage.tsx` — client gate and CSS fallback
- `components/portfolio/HeroCanvas.tsx` — Three.js scene
- `components/portfolio/PublicNav.tsx` — public navigation
- `components/portfolio/ProjectDialog.tsx` — client dialog
- `components/layout/social.ts` — the current LinkedIn, GitHub, and email links, moved out of `Navbar.tsx`

Change:

- `app/(pages)/page.tsx` — non-blocking redirect
- `app/(pages)/portfolio/page.tsx` — server composition
- `components/portfolio/Skills.tsx` — server grid, no `SkillBox`
- `components/portfolio/Projects.tsx` — server cards plus `ProjectDialog`
- `components/portfolio/Contact.tsx` — import path for `socialLink` only
- `app/globals.css` — only rules utilities cannot express, including `content-visibility` on the project grid

`/portfolio` stops rendering `Navbar`, `About`, `AnimateWrapper`, `SkillBox`, `ProjectBox`, and `InfoModal`. Leave those files in place. `InfoModal` and `AnimateWrapper` are still used by dashboard, login, and not-found. Do not edit dashboard pages, API routes, or models.
