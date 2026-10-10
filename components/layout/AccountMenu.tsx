"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import LogoutButton from "@/components/layout/LogoutButton";

export const accountMenuLinks = [
	{ href: "/portfolio/dashboard", label: "Dashboard" },
	{ href: "/portfolio/dashboard/settings", label: "Settings" },
];

const menuItemClass =
	"block px-4 py-3 text-left text-sm uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-[#8b7cff]";

const menuCurrentClass =
	"block px-4 py-3 text-left text-sm uppercase tracking-[0.18em] text-[#8b7cff]";

const AccountMenu = ({
	currentHref,
	onNavigate,
}: {
	currentHref?: string;
	onNavigate?: () => void;
}) => {
	const [open, setOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);
	const menuId = useId();
	const here = accountMenuLinks.some((link) => link.href === currentHref);

	useEffect(() => {
		if (!open) return;

		const onPointer = (event: MouseEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
		};
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};

		document.addEventListener("mousedown", onPointer);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("mousedown", onPointer);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);

	return (
		<div ref={rootRef} className="relative">
			<button
				type="button"
				className={`rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:text-[#8b7cff] ${here ? "text-[#8b7cff]" : "text-zinc-300"}`}
				aria-expanded={open}
				aria-haspopup="menu"
				aria-controls={menuId}
				onClick={() => setOpen((value) => !value)}
			>
				Account
			</button>
			{open ? (
				<div
					id={menuId}
					role="menu"
					className="absolute right-0 top-full z-30 mt-4 min-w-44 border border-zinc-800 bg-[#0e1016] py-2"
				>
					{accountMenuLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							role="menuitem"
							aria-current={currentHref === link.href ? "page" : undefined}
							onClick={() => {
								setOpen(false);
								onNavigate?.();
							}}
							className={
								currentHref === link.href ? menuCurrentClass : menuItemClass
							}
						>
							{link.label}
						</Link>
					))}
					<div className="mx-4 my-2 h-px bg-zinc-800" role="separator" />
					<div className="px-4 py-3" role="none">
						<LogoutButton className="block w-full text-left" />
					</div>
				</div>
			) : null}
		</div>
	);
};

export default AccountMenu;
