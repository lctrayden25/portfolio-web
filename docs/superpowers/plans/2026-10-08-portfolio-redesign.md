# Public Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the public `/portfolio` page as a dark editorial layout with one lazy Three.js hero, and stop that page from waiting on client fetches or Framer Motion.

**Architecture:** `app/(pages)/portfolio/page.tsx` becomes a Server Component that loads projects with the existing `getProjects()` action. Navigation, the hero gate, and the project dialog are the only client islands. Three.js loads only after `HeroStage` confirms a wide viewport and no reduced-motion preference. The home route redirects before any database work finishes.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS 3, `three` (no React Three Fiber), existing `getProjects()` server action, Node.js built-in test runner.

## Global Constraints

- Public page background is `#07080d`; accent is `#8b7cff`; secondary text is zinc; font stays Inter.
- Hero eyebrow is exactly `Software Engineer`.
- Hero title is exactly `Hi, I'm Rayden`, with only Rayden in `#8b7cff`.
- Hero second line is exactly `A Web Developer`.
- Hero body is exactly `More than 3 years of experience in application design and development with below skills and tools. Let's chat with me for the cooperation.`
- Projects heading stays the existing string `What I've Bulit`. Skills heading stays `What I Use`.
- Social URLs stay `https://www.linkedin.com/in/rayden-li-52374b1b3/?originalSubdomain=hk`, `https://github.com/lctrayden25`, and `mailto:raydentao25@gmail.com`.
- Canvas loads only when `(min-width: 768px)` matches and `(prefers-reduced-motion: reduce)` does not.
- Scene uses vanilla Three.js, about 600 points, pixel ratio `Math.min(window.devicePixelRatio, 1.5)`, pointer tilt at most 0.15 radians, and pauses offscreen.
- Do not add React Three Fiber, Drei, or a second font.
- Do not edit dashboard pages, API routes, or Mongoose models.
- Leave `Navbar.tsx`, `About.tsx`, `SkillBox.tsx`, `ProjectBox.tsx`, `InfoModal.tsx`, and `AnimateWrapper.tsx` on disk. `/portfolio` must not render them.
- This repo has no Jest or Vitest. Pure functions are tested with `node --experimental-strip-types --test`. UI is verified with `npm run build` and the browser checklist in Task 7.
- Exclude `**/*.test.ts` from `tsconfig.json` so Node test imports that use a `.ts` suffix do not fail `tsc`.

---

### Task 1: Shared data and hero gate

**Files:**
- Create: `components/layout/social.tsx`
- Create: `components/portfolio/heroGate.ts`
- Create: `components/portfolio/heroGate.test.ts`
- Create: `components/portfolio/publicProject.ts`
- Create: `components/portfolio/publicProject.test.ts`
- Modify: `components/layout/Navbar.tsx`
- Modify: `components/portfolio/Contact.tsx`
- Modify: `tsconfig.json`
- Modify: `package.json` via npm
- Test: `components/portfolio/heroGate.test.ts`, `components/portfolio/publicProject.test.ts`

**Interfaces:**
- Consumes: current social URLs and the project JSON fields `_id`, `name`, `imageSrc`, `tags`, `descriptions`.
- Produces:
  - `socialLink` array of `{ key: string; href: string; icon: React.ReactNode }`
  - `canLoadHeroCanvas(isWide: boolean, reduceMotion: boolean): boolean`
  - `type PublicProject = { _id: string; name: string; imageSrc: string; tags: string; descriptions: string }`
  - `toPublicProjects(data: unknown): PublicProject[]`
  - `isRenderableImageSrc(src: string): boolean`
  - `splitLines(value: string): string[]`

- [ ] **Step 1: Exclude Node test files from TypeScript project checks**

In `tsconfig.json`, add the test glob to `exclude`:

```json
"exclude": [
  "node_modules",
  "**/*.test.ts"
]
```

- [ ] **Step 2: Write the failing hero-gate test**

Create `components/portfolio/heroGate.test.ts`:

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { canLoadHeroCanvas } from "./heroGate.ts";

test("loads the canvas only on a wide screen without reduced motion", () => {
	assert.equal(canLoadHeroCanvas(true, false), true);
	assert.equal(canLoadHeroCanvas(false, false), false);
	assert.equal(canLoadHeroCanvas(true, true), false);
	assert.equal(canLoadHeroCanvas(false, true), false);
});
```

- [ ] **Step 3: Run the hero-gate test and confirm it fails**

Run: `node --experimental-strip-types --test components/portfolio/heroGate.test.ts`

Expected: FAIL because `heroGate.ts` does not exist.

- [ ] **Step 4: Implement the hero gate**

Create `components/portfolio/heroGate.ts`:

```ts
export function canLoadHeroCanvas(isWide: boolean, reduceMotion: boolean): boolean {
	return isWide && !reduceMotion;
}
```

- [ ] **Step 5: Run the hero-gate test and confirm it passes**

Run: `node --experimental-strip-types --test components/portfolio/heroGate.test.ts`

Expected: PASS, 1 test.

- [ ] **Step 6: Write the failing project-normalizer test**

Create `components/portfolio/publicProject.test.ts`:

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import {
	isRenderableImageSrc,
	splitLines,
	toPublicProjects,
} from "./publicProject.ts";

test("keeps published project fields and drops malformed rows", () => {
	const projects = toPublicProjects([
		{
			_id: "abc",
			name: "Ephmall",
			imageSrc: "https://example.com/eph.png",
			tags: "PHP\nMySQL",
			descriptions: "One\nTwo",
		},
		{ name: "Missing id" },
		null,
	]);

	assert.deepEqual(projects, [
		{
			_id: "abc",
			name: "Ephmall",
			imageSrc: "https://example.com/eph.png",
			tags: "PHP\nMySQL",
			descriptions: "One\nTwo",
		},
	]);
});

test("returns an empty list for a failed fetch", () => {
	assert.deepEqual(toPublicProjects(undefined), []);
	assert.deepEqual(toPublicProjects({ error: true }), []);
});

test("splits on newlines and ignores blank lines", () => {
	assert.deepEqual(splitLines("PHP\n\nMySQL\n"), ["PHP", "MySQL"]);
});

test("accepts only root-relative and https image sources", () => {
	assert.equal(isRenderableImageSrc("/images/eph.png"), true);
	assert.equal(isRenderableImageSrc("https://example.com/eph.png"), true);
	assert.equal(isRenderableImageSrc("http://example.com/eph.png"), false);
	assert.equal(isRenderableImageSrc(""), false);
});
```

- [ ] **Step 7: Run the normalizer test and confirm it fails**

Run: `node --experimental-strip-types --test components/portfolio/publicProject.test.ts`

Expected: FAIL because `publicProject.ts` does not exist.

- [ ] **Step 8: Implement the normalizer**

Create `components/portfolio/publicProject.ts`:

```ts
export type PublicProject = {
	_id: string;
	name: string;
	imageSrc: string;
	tags: string;
	descriptions: string;
};

export function toPublicProjects(data: unknown): PublicProject[] {
	if (!Array.isArray(data)) return [];

	return data.flatMap((item) => {
		if (!item || typeof item !== "object") return [];
		const record = item as Record<string, unknown>;
		if (typeof record._id !== "string" || typeof record.name !== "string") {
			return [];
		}

		return [
			{
				_id: record._id,
				name: record.name,
				imageSrc: typeof record.imageSrc === "string" ? record.imageSrc : "",
				tags: typeof record.tags === "string" ? record.tags : "",
				descriptions:
					typeof record.descriptions === "string" ? record.descriptions : "",
			},
		];
	});
}

export function splitLines(value: string): string[] {
	return value
		.split("\n")
		.map((line) => line.trim())
		.filter((line) => line.length > 0);
}

export function isRenderableImageSrc(src: string): boolean {
	return src.startsWith("/") || src.startsWith("https://");
}
```

- [ ] **Step 9: Run the normalizer test and confirm it passes**

Run: `node --experimental-strip-types --test components/portfolio/publicProject.test.ts`

Expected: PASS, 4 tests.

- [ ] **Step 10: Move social links out of the navbar**

Create `components/layout/social.tsx`:

```tsx
import { AiOutlineMail } from "react-icons/ai";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export const socialLink = [
	{
		key: "linkedin",
		href: "https://www.linkedin.com/in/rayden-li-52374b1b3/?originalSubdomain=hk",
		icon: <FaLinkedinIn size={25} />,
	},
	{
		key: "github",
		href: "https://github.com/lctrayden25",
		icon: <FaGithub size={25} />,
	},
	{
		key: "mail",
		href: "mailto:raydentao25@gmail.com",
		icon: <AiOutlineMail size={25} />,
	},
];
```

In `components/layout/Navbar.tsx`, delete the local `SocialLink` type and the `socialLink` array (the block that currently starts with `export type SocialLink` and ends with the mail entry). Add this import with the other imports:

```tsx
import { socialLink } from "./social";
```

Add this re-export after the imports so `components/portfolio/About.tsx` still compiles:

```tsx
export { socialLink } from "./social";
```

Do not change navbar markup in this task.

In `components/portfolio/Contact.tsx`, replace:

```tsx
import { socialLink } from "../layout/Navbar";
```

with:

```tsx
import { socialLink } from "../layout/social";
```

- [ ] **Step 11: Install Three.js**

Run: `npm install three && npm install -D @types/three`

Expected: `three` is in `dependencies` and `@types/three` is in `devDependencies`. Do not install `@react-three/fiber` or `@react-three/drei`.

- [ ] **Step 12: Typecheck**

Run: `npx tsc --noEmit`

Expected: exit code 0.

- [ ] **Step 13: Commit**

```bash
git add tsconfig.json package.json package-lock.json components/layout/social.tsx components/layout/Navbar.tsx components/portfolio/Contact.tsx components/portfolio/heroGate.ts components/portfolio/heroGate.test.ts components/portfolio/publicProject.ts components/portfolio/publicProject.test.ts
git commit -m "$(cat <<'EOF'
Add public portfolio data helpers and Three.js.

EOF
)"
```

---

### Task 2: Non-blocking home redirect

**Files:**
- Modify: `app/(pages)/page.tsx`

**Interfaces:**
- Consumes: `dbConnect`, `Logs.create`, `headers()`, `redirect`.
- Produces: `/` redirects to `/portfolio` without awaiting the database.

- [ ] **Step 1: Replace the blocking index page**

Replace `app/(pages)/page.tsx` with:

```tsx
import dbConnect from "@/lib/backend/dbConnect";
import Logs from "@/models/logs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default function Index() {
	const referer = headers().get("referer");

	if (referer && process.env.NODE_ENV === "production") {
		try {
			const url = new URL(referer);
			if (url.origin !== process.env.NEXT_PUBLIC_PRODUCTION_API_URL) {
				void dbConnect()
					.then(() => Logs.create({ referer }))
					.catch((error) => {
						console.log(error);
					});
			}
		} catch (error) {
			console.log(error);
		}
	}

	redirect("/portfolio");
}
```

- [ ] **Step 2: Confirm the redirect is not awaited**

Run: `rg "await dbConnect|await Logs" "app/(pages)/page.tsx"`

Expected: no matches.

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`

Expected: exit code 0.

- [ ] **Step 4: Commit**

```bash
git add "app/(pages)/page.tsx"
git commit -m "$(cat <<'EOF'
Redirect the home page without waiting on the database.

EOF
)"
```

---

### Task 3: Public navigation

**Files:**
- Create: `components/portfolio/PublicNav.tsx`

**Interfaces:**
- Consumes: nothing from Task 1 except the page anchors defined here.
- Produces: default export `PublicNav` with links `#about`, `#skills`, and `#projects`.

- [ ] **Step 1: Create the nav**

Create `components/portfolio/PublicNav.tsx`:

```tsx
"use client";

import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

const links = [
	{ key: "about", label: "About", href: "#about" },
	{ key: "skills", label: "Skills", href: "#skills" },
	{ key: "projects", label: "Projects", href: "#projects" },
];

export default function PublicNav() {
	const [open, setOpen] = useState(false);

	const close = () => setOpen(false);

	return (
		<header className="fixed inset-x-0 top-0 z-20 border-b border-zinc-800 bg-transparent">
			<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5">
				<a href="#about" className="text-sm tracking-[0.2em] text-zinc-100">
					Rayden Li
				</a>
				<nav className="hidden gap-8 md:flex">
					{links.map((link) => (
						<a
							key={link.key}
							href={link.href}
							className="text-sm uppercase tracking-[0.18em] text-zinc-300 hover:text-[#8b7cff]"
						>
							{link.label}
						</a>
					))}
				</nav>
				<button
					type="button"
					className="border border-zinc-700 bg-transparent p-3 text-zinc-100 shadow-none md:hidden"
					aria-expanded={open}
					aria-label={open ? "Close menu" : "Open menu"}
					onClick={() => setOpen((value) => !value)}
				>
					{open ? <AiOutlineClose size={22} /> : <AiOutlineMenu size={22} />}
				</button>
			</div>
			{open ? (
				<nav className="border-t border-zinc-800 bg-[#07080d] px-5 py-6 md:hidden">
					{links.map((link) => (
						<a
							key={link.key}
							href={link.href}
							onClick={close}
							className="block py-3 text-sm uppercase tracking-[0.18em] text-zinc-200"
						>
							{link.label}
						</a>
					))}
				</nav>
			) : null}
		</header>
	);
}
```

The global `button` style in `app/globals.css` adds a purple gradient. The `bg-transparent`, `shadow-none`, and `border` classes on this button override that for the menu control. Do not add a scroll listener, Redux, or Framer Motion.

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`

Expected: exit code 0.

- [ ] **Step 3: Commit**

```bash
git add components/portfolio/PublicNav.tsx
git commit -m "$(cat <<'EOF'
Add the public portfolio navigation.

EOF
)"
```

---

### Task 4: Hero and lazy canvas

**Files:**
- Create: `components/portfolio/Hero.tsx`
- Create: `components/portfolio/HeroStage.tsx`
- Create: `components/portfolio/HeroCanvas.tsx`

**Interfaces:**
- Consumes: `canLoadHeroCanvas(isWide: boolean, reduceMotion: boolean): boolean` and `socialLink`.
- Produces: default exports `Hero`, `HeroStage`, and `HeroCanvas`. `HeroCanvas` props are `{ onUnavailable: () => void }`.

- [ ] **Step 1: Create the canvas**

Create `components/portfolio/HeroCanvas.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const POINT_COUNT = 600;
const MAX_TILT = 0.15;

type HeroCanvasProps = {
	onUnavailable: () => void;
};

export default function HeroCanvas({ onUnavailable }: HeroCanvasProps) {
	const mountRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const mount = mountRef.current;
		if (!mount) return;

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({
				alpha: true,
				antialias: false,
				powerPreference: "low-power",
			});
		} catch (error) {
			console.log(error);
			onUnavailable();
			return;
		}

		if (!renderer.getContext()) {
			renderer.dispose();
			onUnavailable();
			return;
		}

		let frame = 0;
		let running = true;
		const pointer = { x: 0, y: 0 };

		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
		renderer.setClearColor(0x000000, 0);
		mount.appendChild(renderer.domElement);

		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
		camera.position.z = 8;
		const group = new THREE.Group();
		scene.add(group);

		const positions = new Float32Array(POINT_COUNT * 3);
		for (let index = 0; index < POINT_COUNT; index += 1) {
			positions[index * 3] = (Math.random() - 0.5) * 8;
			positions[index * 3 + 1] = (Math.random() - 0.5) * 5;
			positions[index * 3 + 2] = (Math.random() - 0.5) * 4;
		}

		const pointGeometry = new THREE.BufferGeometry();
		pointGeometry.setAttribute(
			"position",
			new THREE.BufferAttribute(positions, 3)
		);
		const pointMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 0.025,
			transparent: true,
			opacity: 0.85,
			depthWrite: false,
		});
		group.add(new THREE.Points(pointGeometry, pointMaterial));

		const linePositions: number[] = [];
		for (let index = 0; index < POINT_COUNT; index += 12) {
			const ax = positions[index * 3];
			const ay = positions[index * 3 + 1];
			const az = positions[index * 3 + 2];
			const limit = Math.min(index + 40, POINT_COUNT);
			for (let next = index + 1; next < limit; next += 1) {
				const bx = positions[next * 3];
				const by = positions[next * 3 + 1];
				const bz = positions[next * 3 + 2];
				const dx = ax - bx;
				const dy = ay - by;
				const dz = az - bz;
				if (dx * dx + dy * dy + dz * dz < 2.2) {
					linePositions.push(ax, ay, az, bx, by, bz);
				}
			}
		}

		const lineGeometry = new THREE.BufferGeometry();
		lineGeometry.setAttribute(
			"position",
			new THREE.Float32BufferAttribute(linePositions, 3)
		);
		const lineMaterial = new THREE.LineBasicMaterial({
			color: 0x8b7cff,
			transparent: true,
			opacity: 0.35,
		});
		group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

		const resize = () => {
			const width = mount.clientWidth;
			const height = mount.clientHeight;
			if (!width || !height) return;
			camera.aspect = width / height;
			camera.updateProjectionMatrix();
			renderer.setSize(width, height, false);
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
		};

		const onPointer = (event: PointerEvent) => {
			const rect = mount.getBoundingClientRect();
			pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
			pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
		};

		const clock = new THREE.Clock();
		const tick = () => {
			if (!running) return;
			group.rotation.y = clock.getElapsedTime() * 0.08 + pointer.x * MAX_TILT;
			group.rotation.x = pointer.y * -MAX_TILT;
			renderer.render(scene, camera);
			frame = window.requestAnimationFrame(tick);
		};

		const observer = new IntersectionObserver(([entry]) => {
			running = entry.isIntersecting;
			if (running) frame = window.requestAnimationFrame(tick);
		});

		resize();
		observer.observe(mount);
		frame = window.requestAnimationFrame(tick);
		window.addEventListener("resize", resize);
		mount.addEventListener("pointermove", onPointer);

		return () => {
			running = false;
			window.cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("resize", resize);
			mount.removeEventListener("pointermove", onPointer);
			pointGeometry.dispose();
			pointMaterial.dispose();
			lineGeometry.dispose();
			lineMaterial.dispose();
			renderer.dispose();
			renderer.domElement.remove();
		};
	}, [onUnavailable]);

	return <div ref={mountRef} className="absolute inset-0" />;
}
```

- [ ] **Step 2: Create the stage gate**

Create `components/portfolio/HeroStage.tsx`:

```tsx
"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { canLoadHeroCanvas } from "./heroGate";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

type StageMode = "pending" | "canvas" | "fallback";

class CanvasBoundary extends Component<
	{ children: ReactNode; onError: () => void },
	{ failed: boolean }
> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	componentDidCatch() {
		this.props.onError();
	}

	render() {
		if (this.state.failed) return null;
		return this.props.children;
	}
}

export default function HeroStage() {
	const [mode, setMode] = useState<StageMode>("pending");

	useEffect(() => {
		const isWide = window.matchMedia("(min-width: 768px)").matches;
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		setMode(canLoadHeroCanvas(isWide, reduceMotion) ? "canvas" : "fallback");
	}, []);

	return (
		<div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-zinc-800 bg-[radial-gradient(circle_at_30%_20%,rgba(139,124,255,0.35),transparent_55%),linear-gradient(160deg,#12141c,#07080d)]">
			{mode === "canvas" ? (
				<CanvasBoundary onError={() => setMode("fallback")}>
					<HeroCanvas onUnavailable={() => setMode("fallback")} />
				</CanvasBoundary>
			) : null}
		</div>
	);
}
```

`next/dynamic` loads `HeroCanvas` only when that element renders. Pending and fallback modes leave the gradient in place and do not request Three.js.

- [ ] **Step 3: Create the server hero**

Create `components/portfolio/Hero.tsx`:

```tsx
import { socialLink } from "@/components/layout/social";
import HeroStage from "@/components/portfolio/HeroStage";

export default function Hero() {
	return (
		<section id="about" className="px-5 pb-16 pt-28 md:min-h-screen">
			<div className="mx-auto grid w-full max-w-[1120px] items-center gap-12 md:grid-cols-2">
				<div>
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Software Engineer
					</p>
					<h1 className="py-4 text-zinc-100">
						{"Hi, I'm "}
						<span className="text-[#8b7cff]">Rayden</span>
					</h1>
					<p className="text-2xl text-zinc-300 md:text-4xl">A Web Developer</p>
					<p className="mt-6 max-w-xl leading-8 text-zinc-400">
						More than 3 years of experience in application design and
						development with below skills and tools. Let's chat with me for the
						cooperation.
					</p>
					<div className="mt-10 flex gap-4">
						{socialLink.map((link) => (
							<a
								key={link.key}
								href={link.href}
								target={link.href.startsWith("mailto:") ? undefined : "_blank"}
								rel={
									link.href.startsWith("mailto:")
										? undefined
										: "noreferrer"
								}
								className="rounded-full border border-zinc-700 p-3 text-zinc-100 hover:border-[#8b7cff]"
							>
								{link.icon}
							</a>
						))}
					</div>
				</div>
				<HeroStage />
			</div>
		</section>
	);
}
```

- [ ] **Step 4: Confirm the public hero does not import Framer Motion**

Run: `rg "framer-motion" components/portfolio/Hero.tsx components/portfolio/HeroStage.tsx components/portfolio/HeroCanvas.tsx`

Expected: no matches.

- [ ] **Step 5: Typecheck**

Run: `npx tsc --noEmit`

Expected: exit code 0.

- [ ] **Step 6: Commit**

```bash
git add components/portfolio/Hero.tsx components/portfolio/HeroStage.tsx components/portfolio/HeroCanvas.tsx
git commit -m "$(cat <<'EOF'
Add a lazy Three.js hero to the public portfolio.

EOF
)"
```

---

### Task 5: Server-rendered skills

**Files:**
- Modify: `components/portfolio/Skills.tsx`

**Interfaces:**
- Consumes: the skill labels already rendered by `Skills.tsx`.
- Produces: a Server Component default export `Skills` with `id="skills"`. It must not import `SkillBox` or `useMediaQuery`.

- [ ] **Step 1: Replace the skills section**

Replace `components/portfolio/Skills.tsx` with:

```tsx
import { FaJava, FaNodeJs, FaReact } from "react-icons/fa";
import {
	SiAmazonaws,
	SiApollographql,
	SiFirebase,
	SiJavascript,
	SiLaravel,
	SiMongodb,
	SiMysql,
	SiPhp,
	SiSpringboot,
	SiTypescript,
} from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import { BsGit, BsWordpress } from "react-icons/bs";

const skills = [
	{ label: "JavaScript", icon: <SiJavascript /> },
	{ label: "TypeScript", icon: <SiTypescript /> },
	{ label: "React.js", icon: <FaReact /> },
	{ label: "Node.js", icon: <FaNodeJs /> },
	{ label: "Next.js", icon: <TbBrandNextjs /> },
	{ label: "MongoDB", icon: <SiMongodb /> },
	{ label: "Apollo GraphQL", icon: <SiApollographql /> },
	{ label: "Java", icon: <FaJava /> },
	{ label: "Spring Boot", icon: <SiSpringboot /> },
	{ label: "PHP", icon: <SiPhp /> },
	{ label: "MySQL", icon: <SiMysql /> },
	{ label: "Laravel", icon: <SiLaravel /> },
	{ label: "WordPress", icon: <BsWordpress /> },
	{ label: "Firebase", icon: <SiFirebase /> },
	{ label: "AWS", icon: <SiAmazonaws /> },
	{ label: "Git", icon: <BsGit /> },
];

export default function Skills() {
	return (
		<section id="skills" className="px-5 py-24">
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Skills
				</p>
				<h2 className="py-4 text-zinc-100">What I Use</h2>
				<ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
					{skills.map((skill) => (
						<li
							key={skill.label}
							className="flex items-center gap-3 border border-zinc-800 bg-[#0e1016] px-4 py-4 text-zinc-100 hover:border-[#8b7cff] [&_svg]:h-8 [&_svg]:w-8 md:[&_svg]:h-10 md:[&_svg]:w-10"
						>
							{skill.icon}
							<span className="text-sm">{skill.label}</span>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
```

Do not add `"use client"`. Icon size comes from the `[&_svg]` classes.

- [ ] **Step 2: Confirm SkillBox is gone from this file**

Run: `rg "SkillBox|useMediaQuery|framer-motion" components/portfolio/Skills.tsx`

Expected: no matches.

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`

Expected: exit code 0.

- [ ] **Step 4: Commit**

```bash
git add components/portfolio/Skills.tsx
git commit -m "$(cat <<'EOF'
Render the skills grid on the server.

EOF
)"
```

---

### Task 6: Projects section and dialog

**Files:**
- Create: `components/portfolio/ProjectDialog.tsx`
- Modify: `components/portfolio/Projects.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `PublicProject`, `toPublicProjects`, `splitLines`, `isRenderableImageSrc`.
- Produces: `Projects({ projects }: { projects: unknown })` and `ProjectDialog({ projects }: { projects: PublicProject[] })`.

The card buttons need click state, so the card grid lives in the client file `ProjectDialog.tsx`. `Projects.tsx` stays a Server Component: it normalizes data, renders the heading, renders the empty line, and mounts one dialog island.

- [ ] **Step 1: Add the grid containment rule**

Append to `app/globals.css`:

```css
.project-grid {
	content-visibility: auto;
	contain-intrinsic-size: auto 640px;
}
```

- [ ] **Step 2: Create the dialog island**

Create `components/portfolio/ProjectDialog.tsx`:

```tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
	isRenderableImageSrc,
	splitLines,
	type PublicProject,
} from "./publicProject";

type ProjectDialogProps = {
	projects: PublicProject[];
};

export default function ProjectDialog({ projects }: ProjectDialogProps) {
	const [openId, setOpenId] = useState<string | null>(null);
	const selected = projects.find((project) => project._id === openId) ?? null;

	useEffect(() => {
		if (!selected) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpenId(null);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [selected]);

	return (
		<>
			<ul className="project-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{projects.map((project) => (
					<li key={project._id} className="border border-zinc-800 bg-[#0e1016]">
						{isRenderableImageSrc(project.imageSrc) ? (
							<Image
								src={project.imageSrc}
								alt={project.name}
								width={560}
								height={280}
								sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
								className="h-44 w-full object-contain"
							/>
						) : (
							<div className="h-44 w-full bg-[#07080d]" />
						)}
						<div className="flex items-center justify-between gap-4 border-t border-zinc-800 px-4 py-4">
							<h3 className="text-lg text-zinc-100">{project.name}</h3>
							<button
								type="button"
								className="bg-transparent p-0 text-sm uppercase tracking-[0.14em] text-[#8b7cff] shadow-none"
								onClick={() => setOpenId(project._id)}
							>
								More Info
							</button>
						</div>
					</li>
				))}
			</ul>
			{selected ? (
				<div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4">
					<div
						role="dialog"
						aria-modal="true"
						aria-labelledby="project-dialog-title"
						className="max-h-[80vh] w-full max-w-2xl overflow-auto border border-zinc-800 bg-[#0e1016] p-8"
					>
						<div className="flex items-start justify-between gap-6">
							<h3 id="project-dialog-title" className="text-2xl text-zinc-100">
								{selected.name}
							</h3>
							<button
								type="button"
								className="bg-transparent p-0 text-sm text-zinc-300 shadow-none"
								onClick={() => setOpenId(null)}
							>
								Close
							</button>
						</div>
						<ul className="mt-6 flex flex-wrap gap-2">
							{splitLines(selected.tags).map((tag) => (
								<li
									key={tag}
									className="border border-zinc-700 px-3 py-1 text-sm text-zinc-200"
								>
									{tag}
								</li>
							))}
						</ul>
						<ul className="mt-6 list-disc space-y-3 pl-5 text-zinc-300">
							{splitLines(selected.descriptions).map((line, index) => (
								<li key={`${index}-${line}`}>{line}</li>
							))}
						</ul>
					</div>
				</div>
			) : null}
		</>
	);
}
```

Clicking an id that is not in `projects` leaves `selected` null, so the dialog stays closed.

- [ ] **Step 3: Replace the projects section**

Replace `components/portfolio/Projects.tsx` with:

```tsx
import ProjectDialog from "@/components/portfolio/ProjectDialog";
import { toPublicProjects } from "@/components/portfolio/publicProject";

type ProjectsProps = {
	projects: unknown;
};

export default function Projects({ projects }: ProjectsProps) {
	const list = toPublicProjects(projects);

	return (
		<section id="projects" className="px-5 py-24">
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Projects
				</p>
				<h2 className="py-4 text-zinc-100">{"What I've Bulit"}</h2>
				{list.length === 0 ? (
					<p className="text-zinc-400">No published projects yet.</p>
				) : (
					<ProjectDialog projects={list} />
				)}
			</div>
		</section>
	);
}
```

Do not add `"use client"`, `ProjectBox`, `InfoModal`, or a loading spinner.

- [ ] **Step 4: Typecheck**

Run: `npx tsc --noEmit`

Expected: exit code 0.

- [ ] **Step 5: Commit**

```bash
git add app/globals.css components/portfolio/ProjectDialog.tsx components/portfolio/Projects.tsx
git commit -m "$(cat <<'EOF'
Render public projects from server data.

EOF
)"
```

---

### Task 7: Compose the public page and verify

**Files:**
- Modify: `app/(pages)/portfolio/page.tsx`

**Interfaces:**
- Consumes: `getProjects()`, `PublicNav`, `Hero`, `Skills`, `Projects`, `Footer`.
- Produces: the `/portfolio` Server Component.

- [ ] **Step 1: Replace the page**

Replace `app/(pages)/portfolio/page.tsx` with:

```tsx
import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import Projects from "@/components/portfolio/Projects";
import PublicNav from "@/components/portfolio/PublicNav";
import Skills from "@/components/portfolio/Skills";
import { getProjects } from "@/actions";

export default async function Portfolio() {
	let projects: unknown = [];
	try {
		projects = (await getProjects()) ?? [];
	} catch (error) {
		console.log(error);
		projects = [];
	}

	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<PublicNav />
			<main>
				<Hero />
				<Skills />
				<Projects projects={projects} />
				<Footer />
			</main>
		</div>
	);
}
```

Do not import `AnimateWrapper` or `Navbar`. Do not remove `ReduxProvider` from `app/(pages)/portfolio/layout.tsx`.

- [ ] **Step 2: Confirm the page is not a client bundle entry**

Run: `rg "use client|framer-motion|Navbar|AnimateWrapper|SkillBox|ProjectBox|InfoModal" "app/(pages)/portfolio/page.tsx" components/portfolio/Hero.tsx components/portfolio/Skills.tsx components/portfolio/Projects.tsx`

Expected: no matches.

- [ ] **Step 3: Build**

Run: `npm run build`

Expected: exit code 0. The build lists `/portfolio`.

- [ ] **Step 4: Browser verification**

Start `npm run dev` if it is not already running. Check:

- At a viewport of at least 768px, with motion allowed, `/portfolio` shows the hero copy, a canvas of points and lines, and slight pointer movement. The network panel requests a chunk that includes `three`.
- At a viewport under 768px, the hero stays the gradient and the network panel does not request `three`.
- With `prefers-reduced-motion: reduce` emulated, the hero stays the gradient and does not request `three`.
- About, Skills, and Projects scroll to `#about`, `#skills`, and `#projects`.
- More Info opens the clicked project name, tags, and descriptions. Close and Escape dismiss it.
- The public nav has no dark-mode, Dashboard, or Logout control.
- `/portfolio/dashboard` still renders the existing dashboard UI.

- [ ] **Step 5: Commit**

```bash
git add "app/(pages)/portfolio/page.tsx"
git commit -m "$(cat <<'EOF'
Compose the public portfolio as a server page.

EOF
)"
```
