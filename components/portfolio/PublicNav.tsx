"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { AiOutlineBell, AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import AccountMenu from "@/components/layout/AccountMenu";
import HomeLink from "@/components/layout/HomeLink";
import LogoutButton from "@/components/layout/LogoutButton";
import Separator from "@/components/Separator";
import {
	accountMenuLinks,
	blogsLink,
	loginLink,
	portfolioSectionLinks,
} from "@/lib/frontend/helper/navbarLinks";
import type { PortfolioSection } from "@/provider/SectionContext";

type PublicNavProps = {
	active: PortfolioSection;
	onSelect: (key: PortfolioSection) => void;
	loggedIn: boolean;
	showVisitorSession?: boolean;
	onVisitorSessionClick?: () => void;
};

const iconButtonClass =
	"rounded-none bg-transparent bg-none p-3 text-zinc-100 shadow-none transition-colors hover:border-[#8b7cff]/50 hover:text-[#8b7cff]";

const routeLinkClass =
	"text-sm uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-[#8b7cff]";

export default function PublicNav({
	active,
	onSelect,
	loggedIn,
	showVisitorSession = false,
	onVisitorSessionClick,
}: PublicNavProps) {
	const [open, setOpen] = useState(false);

	const close = () => setOpen(false);

	const renderVisitorSessionButton = () =>
		showVisitorSession ? (
			<button
				type="button"
				aria-label="View visitor session"
				title="Visitor session"
				onClick={() => {
					onVisitorSessionClick?.();
					close();
				}}
				className={iconButtonClass}
			>
				<AiOutlineBell size={20} aria-hidden />
			</button>
		) : null;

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
			<div className="px-5">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between">
					<div className="flex items-center gap-3">
						<HomeLink onClick={(event) => select(event, "about")} />
						<div className="hidden md:block">
							{renderVisitorSessionButton()}
						</div>
					</div>
					<nav className="hidden items-center gap-8 md:flex">
						{portfolioSectionLinks.map((link) => (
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
						<Separator />
						<Link href={blogsLink.href} className={routeLinkClass}>
							{blogsLink.label}
						</Link>
						{loggedIn ? (
							<AccountMenu />
						) : (
							<Link href={loginLink.href} className={routeLinkClass}>
								{loginLink.label}
							</Link>
						)}
					</nav>
					<div className="flex items-center gap-3 md:hidden">
						{renderVisitorSessionButton()}
						<button
							type="button"
							className={iconButtonClass}
							aria-expanded={open}
							aria-label={open ? "Close menu" : "Open menu"}
							onClick={() => setOpen((value) => !value)}
						>
							{open ? <AiOutlineClose size={22} /> : <AiOutlineMenu size={22} />}
						</button>
					</div>
				</div>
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
						{portfolioSectionLinks.map((link) => (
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
						<Separator orientation="horizontal" />
						<Link
							href={blogsLink.href}
							onClick={close}
							className={`${routeLinkClass} block py-3`}
						>
							{blogsLink.label}
						</Link>
						{loggedIn ? null : (
							<Link
								href={loginLink.href}
								onClick={close}
								className={`${routeLinkClass} block py-3`}
							>
								{loginLink.label}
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
