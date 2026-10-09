"use client";

import { useEffect, useState } from "react";

const MIN_MS = 900;
const MAX_MS = 2800;

const SiteEnter = () => {
	const [phase, setPhase] = useState<"show" | "leave" | "done">("show");

	useEffect(() => {
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduce) {
			setPhase("done");
			return;
		}

		let cancelled = false;
		const started = performance.now();
		const fonts =
			typeof document !== "undefined" && document.fonts
				? document.fonts.ready
				: Promise.resolve();
		const loaded = new Promise<void>((resolve) => {
			if (document.readyState === "complete") {
				resolve();
				return;
			}
			window.addEventListener("load", () => resolve(), { once: true });
		});
		const cap = new Promise<void>((resolve) => {
			window.setTimeout(resolve, MAX_MS);
		});

		Promise.race([Promise.all([fonts, loaded]), cap]).then(() => {
			const wait = Math.max(0, MIN_MS - (performance.now() - started));
			window.setTimeout(() => {
				if (cancelled) return;
				setPhase("leave");
				window.setTimeout(() => {
					if (!cancelled) setPhase("done");
				}, 500);
			}, wait);
		});

		return () => {
			cancelled = true;
		};
	}, []);

	if (phase === "done") return null;

	return (
		<div
			role="status"
			aria-live="polite"
			aria-label="Loading"
			className={`fixed inset-0 z-50 flex items-center justify-center bg-[#07080d] text-zinc-100 transition-opacity duration-500 motion-reduce:transition-none ${phase === "leave" ? "pointer-events-none opacity-0" : "opacity-100"}`}
		>
			<div className="w-full max-w-xs px-5 text-center">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Portfolio
				</p>
				<p className="mt-4 text-3xl font-medium tracking-normal">Rayden Li</p>
				<div className="relative mt-8 h-0.5 overflow-hidden bg-zinc-900">
					<div className="absolute inset-0 animate-[loading-shimmer_1.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-[#8b7cff] to-transparent" />
				</div>
			</div>
		</div>
	);
};

export default SiteEnter;
