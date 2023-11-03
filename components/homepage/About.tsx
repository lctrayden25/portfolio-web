"use client";

import React from "react";
import { socialLink } from "../Navbar";
import Link from "next/link";
import { motion } from "framer-motion";

const About = () => {
	return (
		<div id="about" className="w-full h-screen text-center">
			<div className="max-w-[1024px] w-full h-full mx-auto p-5 flex justify-center items-center">
				<div>
					<p className="uppercase tracking-widest text-sm text-gray-600 font-mono">
						{"Let's build something together"}
					</p>
					<h1 className="py-2 md:py-4 text-gray-700">
						{"Hi, I'm "}
						<span className="text-[#5651e5]">{"Rayden"}</span>
					</h1>
					<h1 className="py-2 text-gray-700">{"A Web developer"}</h1>
					<motion.p className="p-2 lg:p-4 max-w-[95%] sm:max-w-[70%] md:max-w-[8s0%] m-auto font-mono">
						{
							"I'm a web developer specializing in building exceptional digital experience, love to develop something with different tools. Let's chat with me for the cooperation."
						}
					</motion.p>
					<div className="flex pt-10 gap-5 justify-between max-w-[300px] mx-auto items-center">
						{socialLink?.map((link) => (
							<Link
								key={link?.key}
								href={link?.href ?? "#"}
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
	);
};

export default About;
