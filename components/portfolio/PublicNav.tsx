"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import AccountMenu, {
	accountMenuLinks,
} from "@/components/layout/AccountMenu";
import HomeLink from "@/components/layout/HomeLink";
import LogoutButton from "@/components/layout/LogoutButton";
import Separator from "@/components/Separator";
import type { PortfolioSection } from "@/provider/SectionContext";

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
			<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5 md:px-0">
				<HomeLink href="/" onClick={(event) => select(event, "about")} />
				<nav className="hidden items-center gap-8 md:flex">
					{links.map((link) => (
						<a
							key={link.key}
							href={link.href}
							aria-current={active === link.key ? "page" : undefined}
							onClick={(event) => select(event, link.key)}
							className={`text-sm uppercase tracking-[0.18em] transition-colors duration-300 ${active === link.key
								? "text-[#8b7cff]"
								: "text-zinc-300 hover:text-[#8b7cff]"
								}`}
						>
							{link.label}
						</a>
					))}
					<Link href="/portfolio/blogs" className={routeLinkClass}>
						Blogs
					</Link>
					{loggedIn ? (
						<AccountMenu />
					) : (
						<Link href="/portfolio/login" className={routeLinkClass}>
							Login
						</Link>
					)}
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
			<div
				className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
			>
				<div className="overflow-hidden [perspective:800px]">
					<nav
						ref={(node) => {
							if (!node) return;
							if (open) node.removeAttribute("inert");
							else node.setAttribute("inert", "");
						}}
						aria-hidden={!open}
						className={`origin-top border-t border-zinc-800 bg-[#07080d] px-5 py-6 backface-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open ? "[transform:rotateX(0deg)]" : "[transform:rotateX(-90deg)]"}`}
					>
						{links.map((link) => (
							<a
								key={link.key}
								href={link.href}
								aria-current={active === link.key ? "page" : undefined}
								onClick={(event) => select(event, link.key)}
								className={`block py-3 text-sm uppercase tracking-[0.18em] transition-colors duration-300 ${active === link.key ? "text-[#8b7cff]" : "text-zinc-200"
									}`}
							>
								{link.label}
							</a>
						))}
						<Link
							href="/portfolio/blogs"
							onClick={close}
							className={`${routeLinkClass} block py-3`}
						>
							Blogs
						</Link>
						<Separator orientation="horizontal" />
						{loggedIn ? null : (
							<Link
								href="/portfolio/login"
								onClick={close}
								className={`${routeLinkClass} block py-3`}
							>
								Login
							</Link>
						)}
						{loggedIn
							? accountMenuLinks.map((link) => (
									<Link
										key={link.href}
										href={link.href}
										onClick={close}
										className={`${routeLinkClass} block py-3`}
									>
										{link.label}
									</Link>
								))
							: null}
						{loggedIn ? (
							<LogoutButton className="block py-3 text-left" />
						) : null}
					</nav>
				</div>
			</div>
		</header>
	);
}
