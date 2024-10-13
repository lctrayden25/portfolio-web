"use client";

import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";
import { logoutStart, logoutSuccess } from "@/redux/admin/adminSlice";
import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { AiOutlineMenu, AiOutlineClose, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import LinkButton from "../LinkButton";
import { motion } from "framer-motion";
import { GrInfo } from "react-icons/gr";
import { FaCode, FaAddressBook } from "react-icons/fa";
import { FiLogIn, FiLogOut } from "react-icons/fi";
import { RiContactsLine } from "react-icons/ri";
import DarkModeButton from "../DarkModeButton";
import CustomButton from "../CustomButton";
import { useCookies } from "react-cookie";

type NavLink = {
	icon?: React.ReactNode;
	label: string;
	url: Url;
	key: string;
}[];

export type SocialLink = {
	icon: React.ReactNode;
	href: Url | string;
	key: string;
}[];

const navLink: NavLink = [
	{
		label: "About",
		url: "/#about",
		key: "about",
		icon: <FaAddressBook size={"20px"} />,
	},
	{
		label: "Skills",
		url: "/#skills",
		key: "skills",
		icon: <FaCode size={"20px"} />,
	},
	{
		label: "Projects",
		url: "/#projects",
		key: "projects",
		icon: <GrInfo size={"20px"} />,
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
	const { currentUser, loading } = useSelector((state: any) => state.admin);
	const { domain } = useApiDomain();
	const dispatch = useDispatch();
	const [loginToken] = useCookies(["token"]);

	const onLogout = useCallback(async () => {
		try {
			dispatch(logoutStart());
			const res = await fetch(`${domain}/api/auth/logout`, {
				method: "GET",
				credentials: "include",
				cache: "no-store",
			});
			dispatch(logoutSuccess());
			return;
		} catch (error) {
			console.log(error);
		}
	}, [dispatch, domain]);

	const onNavClickToScroll = useCallback(
		(sectionId: string) => {
			const section = document.getElementById(sectionId);
			section && section.scrollIntoView({ behavior: "smooth" });
			if (navOpen) {
				setNavOpen(!navOpen);
			}
		},
		[navOpen]
	);

	const onNavClick = () => {
		setNavOpen(!navOpen);
	};

	// const onLinkClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
	// 	setNavOpen(!navOpen);
	// };

	// useEffect(() => {
	// 	if (currentUser && !loginToken?.token) {
	// 		onLogout();
	// 	}
	// }, [currentUser, loginToken?.token, onLogout]);

	useEffect(() => {
		const handleShadow = () => {
			window.screenY > 90 ? setShadow(true) : setShadow(false);
		};

		window.addEventListener("scroll", handleShadow);
	}, [shadow]);

	return (
		<div className={`fixed w-full h-20 ${shadow ? "shadow-xl" : ""} z-[10]`}>
			<div className="flex max-w-[1240px] mx-auto justify-between items-center w-full h-full px-5">
				<DarkModeButton />
				<div>
					<ul className="hidden md:flex md:items-center gap-5 dark:text-white">
						{navLink?.map((link) => (
							<li key={link?.key}>
								<Link
									href="javascript:void(0)"
									className="text-md uppercase font-semibold hover:underline"
									onClick={() => onNavClickToScroll(link?.key)}
								>
									{link?.label}
								</Link>
							</li>
						))}
						{/* <li>
							<LinkButton
								label={currentUser?._id ? "Dashboard" : "Login"}
								href={
									currentUser?._id ? "/portfolio/dashboard" : "/portfolio/login"
								}
								icon={currentUser?._id ? <RiContactsLine /> : <FiLogIn />}
							/>
						</li> */}
						{currentUser?._id && (
							<li>
								<LinkButton
									label={"Dashboard"}
									href={"/portfolio/dashboard"}
									icon={<RiContactsLine />}
								/>
							</li>
						)}
						{currentUser?._id && (
							<li>
								<CustomButton
									label="Logout"
									onClick={onLogout}
									variant="error"
									icon={<FiLogOut />}
								/>
							</li>
						)}
					</ul>
					<div
						className="md:hidden hover:scale-105 cursor-pointer rounded-full shadow-lg shadow-gray-400 dark:shadow-gray-700 p-3 ease-in duration-500 bg-white"
						onClick={onNavClick}
					>
						<AiOutlineMenu size={25} color="#5651e5" />
					</div>
				</div>
			</div>

			<div
				className={
					navOpen ? "fixed left-0 top-0 w-full h-min-screen md:hidden" : ""
				}
			>
				<div
					className={
						navOpen
							? `fixed left-0 top-0 w-full sm:w-[60%] md:w-[45%] h-screen bg-[#ecf0f3] dark:bg-gray-950 p-10 ease-in duration-300 opacity-100 overflow-y-auto`
							: "fixed left-[-100%] top-0 w-full sm:w-[60%] md:w-[45%] h-screen bg-[#ecf0f3] dark:bg-gray-950 p-10 ease-in duration-300 opacity-0"
					}
				>
					<div className="flex w-full items-center justify-between border-b border-gray-300 py-5">
						<h3 className="text-lg font-mono dark:text-white">{"Rayden Li"}</h3>
						<div
							className="rounded-full shadow-lg shadow-gray-400 dark:shadow-gray-700 p-3 cursor-pointer hover:scale-105 ease-in duration-500 bg-white"
							onClick={onNavClick}
						>
							<AiOutlineClose size={25} color={"#5651e5"} />
						</div>
					</div>
					<div className="flex flex-col">
						<ul className="uppercase flex flex-col dark:text-white">
							{navLink?.map((link, index) => (
								<motion.div key={link?.key}>
									<li className="py-4 text-sm hover:font-bold hover:scale-105 ease in duration-500">
										<Link
											href={"javascript:void(0)"}
											onClick={() => onNavClickToScroll(link?.key)}
											className="flex items-center gap-3"
										>
											{link?.label}
										</Link>
									</li>
								</motion.div>
							))}
						</ul>
						<div className="pt-20">
							<div className="flex pt-10 gap-5">
								{socialLink?.map((link) => (
									<Link
										key={link?.key}
										href={link?.href}
										target={link?.href ? "_blank" : "_self"}
									>
										<div className="rounded-full shadow-lg shadow-gray-400 dark:shadow-gray-700 cursor-pointer p-3 hover:scale-105 ease-in duration-500 bg-white">
											{link?.icon}
										</div>
									</Link>
								))}
							</div>
						</div>
						{currentUser?._id && (
							<div className="flex flex-col w-full gap-4 mt-10">
								<LinkButton
									label={"Dashboard"}
									href={"/portfolio/dashboard"}
									icon={<RiContactsLine />}
								/>

								<CustomButton
									label="Logout"
									onClick={onLogout}
									variant="error"
									icon={<FiLogOut />}
								/>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
