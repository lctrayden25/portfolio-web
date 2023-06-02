"use client";

import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";
import React, { Key, useState } from "react";
import { AiOutlineMenu, AiOutlineClose, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

type NavLink = {
	label: String;
	url: Url;
	key: Key;
}[];

const navLink: NavLink = [
	{
		label: "Home",
		url: "#",
		key: "home",
	},
	{
		label: "About",
		url: "#",
		key: "about",
	},
	{
		label: "Skills",
		url: "#",
		key: "skills",
	},
	{
		label: "Projects",
		url: "#",
		key: "project",
	},
	{
		label: "Contact",
		url: "#",
		key: "contact",
	},
];

const Navbar = () => {
	const [navOpen, setNavOpen] = useState<boolean>(false);

	const onNavClick = () => {
		setNavOpen(!navOpen);
	};

	return (
		<div className="fixed w-full h-20 shadow-xl z-[100]">
			<div className="flex justify-between items-center w-full h-full px-5 2xl:px-16">
				<h3>Rayden Li</h3>
				<div>
					<ul className="hidden md:flex">
						{navLink?.map((link) => (
							<Link
								key={link?.key}
								href={link?.url}
								className="ml-10 text-sm uppercase"
							>
								{link?.label}
							</Link>
						))}
					</ul>
					<div
						className="md:hidden hover:scale-105 cursor-pointer"
						onClick={onNavClick}
					>
						<AiOutlineMenu size={25} />
					</div>
				</div>
			</div>

			<div
				className={
					navOpen
						? "fixed left-0 top-0 w-full h-screen bg-black/60 md:hidden"
						: ""
				}
			>
				<div
					className={
						navOpen
							? `fixed left-0 top-0 w-[75%] sm:w-[60%] md:w-[45%] h-screen bg-[#ecf0f3] p-10 ease-in duration-500`
							: "fixed left-[-100%] top-0 w-[75%] sm:w-[60%] md:w-[45%] h-screen bg-[#ecf0f3] p-10 ease-in duration-500"
					}
				>
					<div className="flex w-full items-center justify-between">
						<h3>{"Rayden Li"}</h3>
						<div
							className="rounded-full shadow-lg shadow-gray-400 p-3 cursor-pointer hover:scale-105 ease-in duration-500"
							onClick={onNavClick}
						>
							<AiOutlineClose size={25} />
						</div>
					</div>
					<div className="border-b border-gray-300 my-4">
						<p className="py-4">{"Let's build something."}</p>
					</div>
					<div className="flex flex-col">
						<ul className="uppercase flex flex-col">
							{navLink?.map((link) => (
								<Link
									key={link?.key}
									href={link?.url}
									className="py-4 text-sm hover:font-bold hover:scale-105 ease in duration-500"
								>
									{link?.label}
								</Link>
							))}
						</ul>
						<div className="pt-40">
							<p className="uppercase tracking-widest">{"Let's connect"}</p>
							<div className="flex pt-10 gap-5">
								<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
									<FaLinkedinIn size={25} className="" />
								</div>
								<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
									<FaGithub size={25} className="" />
								</div>
								<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
									<AiOutlineMail size={25} className="" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
