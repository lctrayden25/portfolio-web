"use client";

import Link from "next/link";
import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import HomeLink from "@/components/layout/HomeLink";
import LogoutButton from "@/components/layout/LogoutButton";
import Separator from "../Separator";

export type SiteHeaderLink = {
	href: string;
	label: string;
};

export const signedInNavLinks: SiteHeaderLink[] = [
	{ href: "/portfolio/dashboard", label: "Dashboard" },
	{ href: "/portfolio/blogs", label: "Blogs" },
	{ href: "/portfolio/dashboard/settings", label: "Settings" },
];

const linkClass =
	"text-sm uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-[#8b7cff]";

const currentClass = "text-sm uppercase tracking-[0.18em] text-[#8b7cff]";



const SiteHeader = ({
	brandHref,
	links,
	currentHref,
	showLogout = false,
	loggedIn = false,
}: {
	brandHref: string;
	links: SiteHeaderLink[];
	currentHref?: string;
	showLogout?: boolean;
	loggedIn?: boolean;
}) => {
	const [open, setOpen] = useState(false);
	const signedIn = loggedIn || showLogout;
	const accountHrefs = new Set(signedInNavLinks.map((link) => link.href));
	const publicLinks = signedIn
		? links.filter((link) => !accountHrefs.has(link.href))
		: links;
	const accountLinks = signedIn ? signedInNavLinks : [];
	const navLinks = [...publicLinks, ...accountLinks];
	const showMenu = navLinks.length > 1;

	const itemClass = (href: string, block = false) => {
		const current = currentHref === href;
		return `${current ? currentClass : linkClass}${block ? " block py-3" : ""}`;
	};

	return (
		<header className="sticky top-0 z-20 border-b border-zinc-800 bg-[#07080d]">
			<div className="px-5">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between">
					<HomeLink href={brandHref} />
					<nav className={showMenu ? "hidden items-center gap-8 md:flex" : "flex gap-2"}>
						{publicLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								aria-current={currentHref === link.href ? "page" : undefined}
								className={itemClass(link.href)}
							>
								{link.label}
							</Link>
						))}
						{publicLinks.length > 0 && accountLinks.length > 0 ? (
							<Separator />
						) : null}
						{accountLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								aria-current={currentHref === link.href ? "page" : undefined}
								className={itemClass(link.href)}
							>
								{link.label}
							</Link>
						))}
						{signedIn ? (
							<>
								<Separator />
								<LogoutButton />
							</>
						) : null}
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
			</div>
			{showMenu ? (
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
							{publicLinks.map((link) => (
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
							{publicLinks.length > 0 && accountLinks.length > 0 ? (
								<Separator orientation="horizontal" />
							) : null}
							{accountLinks.map((link) => (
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
							{signedIn ? (
								<>
									<Separator orientation="horizontal" />
									<LogoutButton className="block py-3 text-left" />
								</>
							) : null}
						</nav>
					</div>
				</div>
			) : null}
		</header>
	);
};

export default SiteHeader;
