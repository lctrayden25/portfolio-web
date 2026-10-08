"use client";

import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

const links = [
	{ key: "about", label: "About", href: "#about" },
	{ key: "skills", label: "Skills", href: "#skills" },
	{ key: "projects", label: "Projects", href: "#projects" },
];

export default function PublicNav() {
	const [open, setOpen] = useState(false);

	const close = () => setOpen(false);

	return (
		<header className="fixed inset-x-0 top-0 z-20 border-b border-zinc-800 bg-transparent">
			<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5">
				<a href="#about" className="text-sm tracking-[0.2em] text-zinc-100">
					Rayden Li
				</a>
				<nav className="hidden gap-8 md:flex">
					{links.map((link) => (
						<a
							key={link.key}
							href={link.href}
							className="text-sm uppercase tracking-[0.18em] text-zinc-300 hover:text-[#8b7cff]"
						>
							{link.label}
						</a>
					))}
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
							onClick={close}
							className="block py-3 text-sm uppercase tracking-[0.18em] text-zinc-200"
						>
							{link.label}
						</a>
					))}
				</nav>
			) : null}
		</header>
	);
}
