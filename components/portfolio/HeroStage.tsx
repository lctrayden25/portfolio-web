"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { canLoadHeroCanvas } from "../../lib/frontend/helper/heroGate";
import { usePortfolioSection } from "@/provider/SectionContext";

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
	const active = usePortfolioSection() === "about";
	const [mode, setMode] = useState<StageMode>("pending");

	useEffect(() => {
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		setMode(canLoadHeroCanvas(reduceMotion) ? "canvas" : "fallback");
	}, []);

	return (
		<div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-zinc-800 bg-[radial-gradient(circle_at_30%_20%,rgba(139,124,255,0.35),transparent_55%),linear-gradient(160deg,#12141c,#07080d)] md:aspect-square">
			{mode === "canvas" && active ? (
				<CanvasBoundary onError={() => setMode("fallback")}>
					<HeroCanvas
						active={active}
						onUnavailable={() => setMode("fallback")}
					/>
				</CanvasBoundary>
			) : null}
		</div>
	);
}
