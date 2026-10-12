"use client";

import MarkdownBody from "@/components/blogs/MarkdownBody";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
	isRenderableImageSrc,
	splitLines,
	type PublicProject,
} from "../../lib/frontend/helper/publicProject";

function descriptionMarkdown(value: string) {
	if (
		value.includes("\n\n") ||
		/^([#>*-]|\d+\.)\s/m.test(value) ||
		value.includes("```")
	) {
		return value;
	}
	const lines = splitLines(value);
	if (lines.length <= 1) return value;
	return lines.map((line) => `- ${line}`).join("\n");
}

type ProjectDialogProps = {
	projects: PublicProject[];
};

export default function ProjectDialog({ projects }: ProjectDialogProps) {
	const [rendered, setRendered] = useState<PublicProject | null>(null);
	const [shown, setShown] = useState(false);
	const closeTimer = useRef<number | null>(null);

	const openDialog = (id: string) => {
		const project = projects.find((item) => item._id === id);
		if (!project) return;
		if (closeTimer.current) {
			window.clearTimeout(closeTimer.current);
			closeTimer.current = null;
		}
		setRendered(project);
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		if (reduceMotion) {
			setShown(true);
			return;
		}
		setShown(false);
		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => setShown(true));
		});
	};

	const closeDialog = () => {
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		setShown(false);
		if (closeTimer.current) window.clearTimeout(closeTimer.current);
		closeTimer.current = window.setTimeout(
			() => {
				setRendered(null);
				closeTimer.current = null;
			},
			reduceMotion ? 0 : 200
		);
	};

	useEffect(() => {
		if (!rendered) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") closeDialog();
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [rendered]);

	return (
		<>
			<ul className="project-grid grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
				{projects.map((project) => (
					<li key={project._id}>
						<button
							type="button"
							className="group w-full rounded-none bg-transparent bg-none p-0 text-left normal-case shadow-none hover:opacity-100"
							onClick={() => openDialog(project._id)}
						>
							<div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
								{isRenderableImageSrc(project.imageSrc) ? (
									<Image
										src={project.imageSrc}
										alt=""
										width={560}
										height={350}
										sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
										className="h-full w-full object-cover grayscale brightness-[0.6] transition duration-300 group-hover:brightness-100 group-hover:grayscale-0 group-focus-visible:brightness-100 group-focus-visible:grayscale-0 motion-reduce:transition-none"
									/>
								) : null}
								<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(139,124,255,0.45),rgba(0,0,0,0.22)_42%,rgba(0,0,0,0.5))] transition duration-300 group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none" />
								<div className="pointer-events-none absolute inset-0 bg-black/25 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none" />
							</div>
							<span className="mt-4 flex items-baseline justify-between gap-4">
								<h3 className="text-base font-medium tracking-normal text-zinc-100">
									{project.name}
								</h3>
								<span className="shrink-0 text-xs tracking-[0.18em] text-zinc-500 group-hover:text-[#8b7cff] group-focus-visible:text-[#8b7cff]">
									Details
								</span>
							</span>
						</button>
					</li>
				))}
			</ul>
			{rendered
				? createPortal(
					<div
						onClick={closeDialog}
						className={`fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4 transition-opacity duration-200 motion-reduce:transition-none ${shown ? "opacity-100" : "pointer-events-none opacity-0"
							}`}
					>
						<div
							role="dialog"
							aria-modal="true"
							aria-labelledby="project-dialog-title"
							onClick={(event) => event.stopPropagation()}
							className={`max-h-[80vh] w-full max-w-2xl overflow-auto border border-zinc-800 bg-[#0e1016] p-8 transition duration-200 motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
								}`}
						>
							<div className="flex items-start justify-between gap-6">
								<h3 id="project-dialog-title" className="text-2xl text-zinc-100">
									{rendered.name}
								</h3>
								<button
									type="button"
									className="rounded-none bg-transparent bg-none p-0 text-sm normal-case text-zinc-400 shadow-none hover:opacity-100"
									onClick={closeDialog}
								>
									Close
								</button>
							</div>
							<ul className="mt-6 flex flex-wrap gap-2">
								{splitLines(rendered.tags).map((tag, index) => (
									<li
										key={`${index}-${tag}`}
										className="text-sm tracking-wide text-zinc-400"
									>
										{tag}
									</li>
								))}
							</ul>
							<div className="mt-6">
								<MarkdownBody
									content={descriptionMarkdown(rendered.descriptions)}
									className="min-w-0 space-y-4 text-base leading-7 text-zinc-300"
								/>
							</div>
						</div>
					</div>,
					document.body
				)
				: null}
		</>
	);
}
