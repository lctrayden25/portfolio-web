"use client";

import Link from "next/link";
import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import HomeLink from "@/components/layout/HomeLink";

export type SiteHeaderLink = {
	href: string;
	label: string;
};

const linkClass =
	"text-sm uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-[#8b7cff]";

const currentClass = "text-sm uppercase tracking-[0.18em] text-[#8b7cff]";

const SiteHeader = ({
	brandHref,
	links,
	currentHref,
}: {
	brandHref: string;
	links: SiteHeaderLink[];
	currentHref?: string;
}) => {
	const [open, setOpen] = useState(false);
	const showMenu = links.length > 1;

	const itemClass = (href: string, block = false) => {
		const current = currentHref === href;
		return `${current ? currentClass : linkClass}${block ? " block py-3" : ""}`;
	};

	return (
		<header className="border-b border-zinc-800 bg-[#07080d]">
			<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5 md:px-0">
				<HomeLink href={brandHref} />
				<nav className={showMenu ? "hidden items-center gap-8 md:flex" : "flex"}>
					{links.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							aria-current={currentHref === link.href ? "page" : undefined}
							className={itemClass(link.href)}
						>
							{link.label}
						</Link>
					))}
				</nav>
				{showMenu ? (
					<button
						type="button"
						className="rounded-none border border-zinc-700 bg-transparent bg-none p-3 text-zinc-100 shadow-none md:hidden"
						aria-expanded={open}
						aria-label={open ? "Close menu" : "Open menu"}
						onClick={() => setOpen((value) => !value)}
					>
						{open ? (
							<AiOutlineClose size={22} />
						) : (
							<AiOutlineMenu size={22} />
						)}
					</button>
				) : null}
			</div>
			{showMenu && open ? (
				<nav className="border-t border-zinc-800 px-5 py-6 md:hidden">
					{links.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							aria-current={currentHref === link.href ? "page" : undefined}
							onClick={() => setOpen(false)}
							className={itemClass(link.href, true)}
						>
							{link.label}
						</Link>
					))}
				</nav>
			) : null}
		</header>
	);
};

export default SiteHeader;
