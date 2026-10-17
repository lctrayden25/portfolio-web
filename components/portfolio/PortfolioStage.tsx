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
import VisitorSessionModal, {
	dismissVisitorSession,
	wasVisitorSessionDismissed,
} from "@/components/portfolio/VisitorSessionModal";
import {
	PortfolioSectionProvider,
	type PortfolioSection,
} from "@/provider/SectionContext";
import type { VisitorSession } from "@/lib/backend/mutation/visitorAction";

type PortfolioStageProps = {
	about: ReactNode;
	skills: ReactNode;
	projects: ReactNode;
	footer: ReactNode;
	loggedIn: boolean;
	isVisitor: boolean;
	visitorSession: VisitorSession | null;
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
	isVisitor,
	visitorSession,
}: PortfolioStageProps) {
	const [section, setSection] = useState<PortfolioSection>("about");
	const [leaving, setLeaving] = useState<PortfolioSection | null>(null);
	const [height, setHeight] = useState<number | undefined>(undefined);
	const [included, setIncluded] = useState<PortfolioSection[]>(["about"]);
	const sectionRef = useRef(section);
	const includedRef = useRef<Set<PortfolioSection>>(
		new Set<PortfolioSection>(["about"])
	);
	const pendingRef = useRef<PortfolioSection | null>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const panelRefs = useRef<Partial<Record<PortfolioSection, HTMLDivElement>>>(
		{}
	);
	const timerRef = useRef<number | null>(null);
	const visitorCloseTimer = useRef<number | null>(null);
	const [visitorModalOpen, setVisitorModalOpen] = useState(false);
	const [visitorModalShown, setVisitorModalShown] = useState(false);

	const openVisitorModal = useCallback(() => {
		if (visitorCloseTimer.current) {
			window.clearTimeout(visitorCloseTimer.current);
			visitorCloseTimer.current = null;
		}
		setVisitorModalOpen(true);
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		if (reduceMotion) {
			setVisitorModalShown(true);
			return;
		}
		setVisitorModalShown(false);
		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => setVisitorModalShown(true));
		});
	}, []);

	const closeVisitorModal = useCallback(() => {
		if (visitorSession) dismissVisitorSession(visitorSession);
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		setVisitorModalShown(false);
		if (visitorCloseTimer.current) {
			window.clearTimeout(visitorCloseTimer.current);
		}
		visitorCloseTimer.current = window.setTimeout(
			() => {
				setVisitorModalOpen(false);
				visitorCloseTimer.current = null;
			},
			reduceMotion ? 0 : 200
		);
	}, [visitorSession]);

	useEffect(() => {
		if (!isVisitor || !visitorSession) return;
		if (wasVisitorSessionDismissed(visitorSession)) return;
		// Defer open so setState is not synchronous inside the effect body.
		const id = window.setTimeout(() => {
			openVisitorModal();
		}, 0);
		return () => window.clearTimeout(id);
	}, [isVisitor, visitorSession, openVisitorModal]);

	useEffect(() => {
		return () => {
			if (visitorCloseTimer.current) {
				window.clearTimeout(visitorCloseTimer.current);
			}
		};
	}, []);

	const keep = useCallback((keys: PortfolioSection[]) => {
		includedRef.current = new Set(keys);
		setIncluded(keys);
	}, []);

	const transitionTo = useCallback(
		(next: PortfolioSection) => {
			const current = sectionRef.current;
			if (next === current) return;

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
				keep([next]);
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
				keep([next]);
				timerRef.current = null;
			}, 540);
		},
		[keep]
	);

	const go = useCallback(
		(next: PortfolioSection, updateHistory: boolean) => {
			if (next === sectionRef.current) return;

			if (updateHistory) {
				const url = `${window.location.pathname}${window.location.search}#${next}`;
				window.history.pushState(null, "", url);
			}

			resetScroll();

			if (!includedRef.current.has(next)) {
				includedRef.current.add(next);
				setIncluded(Array.from(includedRef.current));
				pendingRef.current = next;
				return;
			}

			transitionTo(next);
		},
		[transitionTo]
	);

	useLayoutEffect(() => {
		const next = pendingRef.current;
		if (!next || !panelRefs.current[next]) return;
		pendingRef.current = null;
		transitionTo(next);
	}, [included, transitionTo]);

	useLayoutEffect(() => {
		const initial = readSection();
		resetScroll();
		if (initial === "about") return;
		sectionRef.current = initial;
		// Defer setState so it is not synchronous inside the layout effect.
		const id = window.setTimeout(() => {
			setSection(initial);
			keep([initial]);
		}, 0);
		return () => window.clearTimeout(id);
	}, [keep]);

	useEffect(() => {
		const onPop = () => go(readSection(), false);
		window.addEventListener("popstate", onPop);
		return () => {
			window.removeEventListener("popstate", onPop);
			if (timerRef.current) window.clearTimeout(timerRef.current);
		};
	}, [go]);

	const nodes: Record<PortfolioSection, ReactNode> = {
		about,
		skills,
		projects,
	};
	const panels = included.map((key) => ({ key, node: nodes[key] }));

	return (
		<PortfolioSectionProvider value={section}>
			<div className="flex flex-1 flex-col">
				{isVisitor && visitorSession ? (
					<VisitorSessionModal
						session={visitorSession}
						open={visitorModalOpen}
						shown={visitorModalShown}
						onClose={closeVisitorModal}
					/>
				) : null}
				<PublicNav
					active={section}
					loggedIn={loggedIn}
					onSelect={(key) => go(key, true)}
					showVisitorSession={Boolean(isVisitor && visitorSession)}
					onVisitorSessionClick={openVisitorModal}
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
										if (!element) {
											delete panelRefs.current[key];
											return;
										}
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
