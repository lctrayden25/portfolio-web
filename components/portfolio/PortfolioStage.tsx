"use client";

import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	type ReactNode,
} from "react";
import PublicNav from "@/components/portfolio/PublicNav";
import {
	PortfolioSectionProvider,
	type PortfolioSection,
} from "@/provider/SectionContext";

type PortfolioStageProps = {
	about: ReactNode;
	skills: ReactNode;
	projects: ReactNode;
	footer: ReactNode;
	loggedIn: boolean;
};

function readSection(): PortfolioSection {
	const hash = window.location.hash.replace("#", "");
	if (hash === "skills" || hash === "projects") return hash;
	return "about";
}

function resetScroll() {
	const root = document.documentElement;
	const previous = root.style.scrollBehavior;
	root.style.scrollBehavior = "auto";
	window.scrollTo(0, 0);
	root.style.scrollBehavior = previous;
}

export default function PortfolioStage({
	about,
	skills,
	projects,
	footer,
	loggedIn,
}: PortfolioStageProps) {
	const [section, setSection] = useState<PortfolioSection>("about");
	const [leaving, setLeaving] = useState<PortfolioSection | null>(null);
	const [height, setHeight] = useState<number | undefined>(undefined);
	const sectionRef = useRef(section);
	const stageRef = useRef<HTMLDivElement>(null);
	const panelRefs = useRef<Partial<Record<PortfolioSection, HTMLDivElement>>>(
		{}
	);
	const timerRef = useRef<number | null>(null);

	const go = useCallback((next: PortfolioSection, updateHistory: boolean) => {
		const current = sectionRef.current;
		if (next === current) return;

		if (updateHistory) {
			const url = `${window.location.pathname}${window.location.search}#${next}`;
			window.history.pushState(null, "", url);
		}

		resetScroll();

		const reduce = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		const stage = stageRef.current;
		const nextPanel = panelRefs.current[next];

		sectionRef.current = next;

		if (reduce || !stage || !nextPanel) {
			setSection(next);
			setLeaving(null);
			setHeight(undefined);
			return;
		}

		const from = stage.getBoundingClientRect().height;
		const to = nextPanel.getBoundingClientRect().height;
		if (timerRef.current) window.clearTimeout(timerRef.current);

		setHeight(from);
		setLeaving(current);
		setSection(next);
		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => setHeight(to));
		});
		timerRef.current = window.setTimeout(() => {
			setHeight(undefined);
			setLeaving(null);
			timerRef.current = null;
		}, 540);
	}, []);

	useLayoutEffect(() => {
		const initial = readSection();
		if (initial !== "about") {
			sectionRef.current = initial;
			setSection(initial);
		}
		resetScroll();
	}, []);

	useEffect(() => {
		const onPop = () => go(readSection(), false);
		window.addEventListener("popstate", onPop);
		return () => {
			window.removeEventListener("popstate", onPop);
			if (timerRef.current) window.clearTimeout(timerRef.current);
		};
	}, [go]);

	const panels: { key: PortfolioSection; node: ReactNode }[] = [
		{ key: "about", node: about },
		{ key: "skills", node: skills },
		{ key: "projects", node: projects },
	];

	return (
		<PortfolioSectionProvider value={section}>
			<div className="flex flex-1 flex-col">
				<PublicNav
					active={section}
					loggedIn={loggedIn}
					onSelect={(key) => go(key, true)}
				/>
				<main className="flex flex-1 flex-col">
					<div
						ref={stageRef}
						className="relative overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
						style={height === undefined ? undefined : { height }}
					>
						{panels.map(({ key, node }) => {
							const current = key === section;
							const outgoing = key === leaving;
							return (
								<div
									key={key}
									ref={(element) => {
										if (!element) return;
										panelRefs.current[key] = element;
										if (current) element.removeAttribute("inert");
										else element.setAttribute("inert", "");
									}}
									aria-hidden={!current}
									className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${current
										? "relative z-10 translate-y-0 opacity-100"
										: outgoing
											? "pointer-events-none absolute inset-x-0 top-0 z-0 w-full translate-y-0 opacity-0"
											: "pointer-events-none absolute inset-x-0 top-0 z-0 w-full translate-y-2 opacity-0"
										}`}
								>
									{node}
								</div>
							);
						})}
					</div>
					<div className="mt-auto">{footer}</div>
				</main>
			</div>
		</PortfolioSectionProvider>
	);
}
