"use client";

import { useApiDomain } from "@/helper/hook";
import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";
import React, { Key, useCallback, useEffect, useState } from "react";
import { AiOutlineMenu, AiOutlineClose, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

type NavLink = {
	label: String;
	url: Url;
	key: Key;
}[];

export type SocialLink = {
	icon: React.ReactNode;
	href: Url | string;
	key: string;
}[];

const navLink: NavLink = [
	// {
	// 	label: "Home",
	// 	url: "/",
	// 	key: "home",
	// },
	{
		label: "About",
		url: "/#about",
		key: "about",
	},
	{
		label: "Skills",
		url: "/#skills",
		key: "skills",
	},
	{
		label: "Projects",
		url: "/#projects",
		key: "project",
	},
	// {
	// 	label: "Contact",
	// 	url: "/#contact",
	// 	key: "contact",
	// },
];

export const socialLink: SocialLink = [
	{
		icon: <FaLinkedinIn size={25} />,
		href: "https://www.linkedin.com/in/rayden-li-52374b1b3/?originalSubdomain=hk",
		key: "linkedin",
	},
	{
		icon: <FaGithub size={25} />,
		href: "https://github.com/lctrayden25",
		key: "github",
	},
	{
		icon: <AiOutlineMail size={25} />,
		href: "mailto:raydentao25@gmail.com",
		key: "mail",
	},
];

const Navbar = () => {
	const [navOpen, setNavOpen] = useState<boolean>(false);
	const [shadow, setShadow] = useState(false);
	const { domain } = useApiDomain();

	const onNavClick = () => {
		setNavOpen(!navOpen);
	};

	const onLinkClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
		setNavOpen(!navOpen);
	};

	useEffect(() => {
		const handlShadow = () => {
			window.screenY > 90 ? setShadow(true) : setShadow(false);
		};

		window.addEventListener("scroll", handlShadow);
	}, [shadow]);

	const login = useCallback(async () => {
		try {
			const res = await fetch(`${domain}/api/signup`, {
				method: "POST",
			});

			const data = await res?.json();
			console.log(data?.error);
		} catch (error) {
			console.log(error);
		}
	}, [domain]);

	return (
		<div
			className={`fixed w-full h-20 ${
				shadow ? "shadow-xl" : ""
			} z-[100] backdrop-blur-sm`}
		>
			<div className="flex max-w-[1240px] mx-auto justify-between items-center w-full h-full px-5">
				<h3
					className="text-2xl font-mono cursor-pointer hover:scale-110 transition-all"
					onClick={() => window.scroll(0, 0)}
				>
					{"Rayden's log"}
				</h3>
				<div>
					<ul className="hidden md:flex md:items-center">
						{navLink?.map((link) => (
							<li key={link?.key}>
								<Link
									href={link?.url}
									className="ml-10 text-md uppercase font-semibold hover:underline"
									// onClick={handleScroll}
								>
									{link?.label}
								</Link>
							</li>
						))}
						<li className="ml-10 text-md uppercase font-semibold hover:underline">
							<button onClick={login} className="px-5 py-3">
								Login
							</button>
						</li>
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
					navOpen ? "fixed left-0 top-0 w-full h-screen md:hidden" : ""
				}
			>
				<div
					className={
						navOpen
							? `fixed left-0 top-0 w-full sm:w-[60%] md:w-[45%] h-screen bg-[#ecf0f3] p-10 ease-in duration-500 opacity-100`
							: "fixed left-[-100%] top-0 w-full sm:w-[60%] md:w-[45%] h-screen bg-[#ecf0f3] p-10 ease-in duration-500 opacity-0"
					}
				>
					<div className="flex w-full items-center justify-between border-b border-gray-300 py-5">
						<h3 className="text-lg font-mono">{"Rayden Li"}</h3>
						<div
							className="rounded-full shadow-lg shadow-gray-400 p-3 cursor-pointer hover:scale-105 ease-in duration-500"
							onClick={onNavClick}
						>
							<AiOutlineClose size={25} />
						</div>
					</div>
					<div className="flex flex-col">
						<ul className="uppercase flex flex-col">
							{/* {navLink?.map((link) => (
								<Link
									key={link?.key}
									href={link?.url}
									className="py-4 text-sm hover:font-bold hover:scale-105 ease in duration-500"
									onClick={onLinkClick}
								>
									{link?.label}
								</Link>
							))} */}

							{navLink?.map((link) => (
								<li
									key={link?.key}
									className="py-4 text-sm hover:font-bold hover:scale-105 ease in duration-500"
								>
									<Link href={link?.url} onClick={onLinkClick}>
										{link?.label}
									</Link>
								</li>
							))}
							{/* <li className="mt-5 text-md uppercase font-semibold hover:underline">
								<button onClick={login} className="px-5 py-3">
									Login
								</button>
							</li> */}
						</ul>
						<div className="pt-40">
							<div className="flex flex-col gap-10">
								<button
									onClick={login}
									className="px-5 py-3 text-md uppercase font-semibold hover:scale-110 ease duration-500 max-w-[150px]"
								>
									Login
								</button>
								<p className="uppercase tracking-widest">{"Let's connect"}</p>
							</div>
							<div className="flex pt-10 gap-5">
								{socialLink?.map((link) => (
									<Link
										key={link?.key}
										href={link?.href}
										target={link?.href ? "_blank" : "_self"}
									>
										<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
											{link?.icon}
										</div>
									</Link>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
