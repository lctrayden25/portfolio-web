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
								className="bg-none rounded-none bg-transparent p-0 text-sm uppercase tracking-[0.14em] text-[#8b7cff] shadow-none"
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
								className="bg-none rounded-none bg-transparent p-0 text-sm text-zinc-300 shadow-none"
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
