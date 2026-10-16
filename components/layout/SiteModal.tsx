"use client";

import type { ReactNode } from "react";
import { createPortal } from "react-dom";

export const siteModalCloseClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] text-zinc-500 shadow-none transition-colors hover:text-[#8b7cff]";

type SiteModalProps = {
	open: boolean;
	shown: boolean;
	onClose: () => void;
	labelledBy: string;
	children: ReactNode;
	panelClassName?: string;
};

export default function SiteModal({
	open,
	shown,
	onClose,
	labelledBy,
	children,
	panelClassName = "max-w-lg",
}: SiteModalProps) {
	if (!open || typeof document === "undefined") return null;

	return createPortal(
		<div
			className={`fixed inset-0 z-40 flex items-center justify-center px-4 transition-opacity duration-200 motion-reduce:transition-none ${shown ? "opacity-100" : "pointer-events-none opacity-0"
				}`}
		>
			<button
				type="button"
				aria-label="Close dialog"
				onClick={onClose}
				className="absolute inset-0 bg-black/80"
			/>
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby={labelledBy}
				className={`relative z-10 w-full overflow-hidden border border-zinc-800 bg-[#161822] p-8 shadow-[0_0_80px_rgba(139,124,255,0.16)] transition duration-200 motion-reduce:transition-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff] before:to-transparent ${panelClassName} ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
					}`}
			>
				{children}
			</div>
		</div>,
		document.body
	);
}
