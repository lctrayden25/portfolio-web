"use client";

import MarkdownBody from "@/components/blogs/MarkdownBody";
import { useRef, useState } from "react";

const fieldClass =
	"dark-field min-h-[400px] w-full resize-y rounded-none border-0 bg-transparent p-4 font-mono text-sm leading-6 text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500";

const modeClass =
	"rounded-none bg-transparent bg-none p-0 text-xs uppercase tracking-[0.18em] shadow-none";

type Mode = "write" | "preview";

function FormatButton({ label, onClick }: { label: string; onClick: () => void }) {
	return (
		<button
			type="button"
			className={`${modeClass} text-zinc-400`}
			onMouseDown={(event) => event.preventDefault()}
			onClick={onClick}
		>
			{label}
		</button>
	);
}

function applyEdit(
	value: string,
	start: number,
	end: number,
	before: string,
	after: string,
	fallback: string
) {
	const selected = value.slice(start, end) || fallback;
	const next = value.slice(0, start) + before + selected + after + value.slice(end);
	const cursorStart = start + before.length;
	return {
		next,
		cursor: [cursorStart, cursorStart + selected.length] as const,
	};
}

export default function MarkdownEditor({
	value,
	onChange,
}: {
	value: string;
	onChange: (value: string) => void;
}) {
	const area = useRef<HTMLTextAreaElement>(null);
	const [mode, setMode] = useState<Mode>("write");

	function edit(before: string, after: string, fallback: string) {
		const el = area.current;
		const start = el?.selectionStart ?? value.length;
		const end = el?.selectionEnd ?? value.length;
		const { next, cursor } = applyEdit(value, start, end, before, after, fallback);
		onChange(next);
		setMode("write");
		requestAnimationFrame(() => {
			const node = area.current;
			if (!node) return;
			node.focus();
			node.selectionStart = cursor[0];
			node.selectionEnd = cursor[1];
		});
	}

	function prefixLines(prefix: string) {
		const el = area.current;
		const start = el?.selectionStart ?? value.length;
		const end = el?.selectionEnd ?? value.length;
		const lineStart = value.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
		const lineEndIndex = value.indexOf("\n", end);
		const lineEnd = lineEndIndex === -1 ? value.length : lineEndIndex;
		const block = value.slice(lineStart, lineEnd);
		const nextBlock = (block || "Item")
			.split("\n")
			.map((line) => (line.startsWith(prefix) ? line : `${prefix}${line}`))
			.join("\n");
		onChange(value.slice(0, lineStart) + nextBlock + value.slice(lineEnd));
		setMode("write");
		requestAnimationFrame(() => {
			const node = area.current;
			if (!node) return;
			node.focus();
			node.selectionStart = lineStart;
			node.selectionEnd = lineStart + nextBlock.length;
		});
	}

	return (
		<div className="border border-zinc-800 bg-[#0e1016]">
			<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-zinc-800 px-4 py-3">
				<div className="flex gap-4">
					<button
						type="button"
						aria-pressed={mode === "write"}
						className={`${modeClass} ${mode === "write" ? "text-[#8b7cff]" : "text-zinc-500"}`}
						onClick={() => setMode("write")}
					>
						Write
					</button>
					<button
						type="button"
						aria-pressed={mode === "preview"}
						className={`${modeClass} ${mode === "preview" ? "text-[#8b7cff]" : "text-zinc-500"}`}
						onClick={() => setMode("preview")}
					>
						Preview
					</button>
				</div>
				{mode === "write" ? (
					<div className="flex gap-3">
						<FormatButton label="B" onClick={() => edit("**", "**", "bold")} />
						<FormatButton label="I" onClick={() => edit("*", "*", "italic")} />
						<FormatButton label="H" onClick={() => prefixLines("## ")} />
						<FormatButton label="Link" onClick={() => edit("[", "](https://)", "link")} />
						<FormatButton label="Code" onClick={() => edit("`", "`", "code")} />
						<FormatButton label="List" onClick={() => prefixLines("- ")} />
					</div>
				) : null}
			</div>
			{mode === "write" ? (
				<textarea
					ref={area}
					value={value}
					onChange={(event) => onChange(event.target.value)}
					placeholder={"## Heading\n\nWrite in Markdown."}
					className={fieldClass}
				/>
			) : (
				<div className="min-h-80 p-4">
					{value.trim() ? (
						<MarkdownBody content={value} />
					) : (
						<p className="text-sm text-zinc-500">Nothing to preview.</p>
					)}
				</div>
			)}
		</div>
	);
}
