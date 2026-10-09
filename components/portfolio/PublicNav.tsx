"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import type { PortfolioSection } from "@/components/portfolio/sectionContext";

const links: { key: PortfolioSection; label: string; href: string }[] = [
	{ key: "about", label: "About", href: "#about" },
	{ key: "skills", label: "Skills", href: "#skills" },
	{ key: "projects", label: "Projects", href: "#projects" },
];

type PublicNavProps = {
	active: PortfolioSection;
	onSelect: (key: PortfolioSection) => void;
	loggedIn: boolean;
};

const routeLinkClass =
	"text-sm uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-[#8b7cff]";

export default function PublicNav({
	active,
	onSelect,
	loggedIn,
}: PublicNavProps) {
	const [open, setOpen] = useState(false);

	const close = () => setOpen(false);

	const select = (
		event: MouseEvent<HTMLAnchorElement>,
		key: PortfolioSection
	) => {
		if (
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			event.button !== 0
		) {
			return;
		}
		event.preventDefault();
		onSelect(key);
		close();
	};

	return (
		<header className="fixed inset-x-0 top-0 z-20 border-b border-zinc-800 bg-[#07080d]">
			<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5">
				<a
					href="#about"
					onClick={(event) => select(event, "about")}
					className="text-sm tracking-[0.2em] text-zinc-100"
				>
					Rayden Li
				</a>
				<nav className="hidden gap-8 md:flex">
					{links.map((link) => (
						<a
							key={link.key}
							href={link.href}
							aria-current={active === link.key ? "page" : undefined}
							onClick={(event) => select(event, link.key)}
							className={`text-sm uppercase tracking-[0.18em] transition-colors duration-300 ${
								active === link.key
									? "text-[#8b7cff]"
									: "text-zinc-300 hover:text-[#8b7cff]"
							}`}
						>
							{link.label}
						</a>
					))}
					{loggedIn ? (
						<Link href="/portfolio/dashboard" className={routeLinkClass}>
							Dashboard
						</Link>
					) : null}
				</nav>
				<button
					type="button"
					className="border border-zinc-700 bg-transparent bg-none rounded-none p-3 text-zinc-100 shadow-none md:hidden"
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
							aria-current={active === link.key ? "page" : undefined}
							onClick={(event) => select(event, link.key)}
							className={`block py-3 text-sm uppercase tracking-[0.18em] transition-colors duration-300 ${
								active === link.key ? "text-[#8b7cff]" : "text-zinc-200"
							}`}
						>
							{link.label}
						</a>
					))}
					{loggedIn ? (
						<Link
							href="/portfolio/dashboard"
							onClick={close}
							className={`${routeLinkClass} block py-3`}
						>
							Dashboard
						</Link>
					) : null}
				</nav>
			) : null}
		</header>
	);
}
