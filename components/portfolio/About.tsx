"use client";

import React from "react";
import { socialLink } from "../layout/Navbar";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeInit = {
	initial: { opacity: 0 },
	animate: { opacity: 1 },
};

const About = () => {
	return (
		<motion.div
			id="about"
			className="w-full h-screen text-center"
			// animate={{ rotate: 180 }}
			transition={{
				repeat: 1,
				repeatType: "reverse",
				duration: 1,
			}}
		>
			<div className="max-w-[1024px] w-full h-full mx-auto px-5 py-16 flex justify-center items-center">
				<div>
					<motion.h1
						initial={fadeInit.initial}
						animate={fadeInit.animate}
						transition={{ delay: 0.5, type: "spring" }}
						className="py-2 md:py-4 text-gray-700 dark:text-white"
					>
						{"Hi, I'm "}
						<span className="text-[#5651e5]">{"Rayden"}</span>
					</motion.h1>
					<motion.h1
						initial={fadeInit.initial}
						animate={fadeInit.animate}
						transition={{ delay: 0.6, type: "spring" }}
						className="py-2 text-gray-700 dark:text-white"
					>
						{"Frontend Full-stack Developer"}
					</motion.h1>
					<motion.p
						initial={fadeInit.initial}
						animate={fadeInit.animate}
						transition={{ delay: 0.7, type: "spring" }}
						className="p-2 lg:p-4 max-w-[95%] sm:max-w-[70%] md:max-w-[8s0%] m-auto font-mono leading-8 dark:text-white"
					>
						{
							"With 5+ years of experience building web and business applications. Strong in React, Next.js, and TypeScript, with hands-on experience integrating GraphQL APIs, developing NestJS APIs, and configuring deployments on Google Cloud Platform."
						}
					</motion.p>
					<div className="flex pt-10 gap-5 justify-between max-w-[300px] mx-auto items-center">
						{socialLink?.map((link, index) => (
							<motion.div
								key={link?.key}
								initial={fadeInit.initial}
								animate={fadeInit.animate}
								transition={{ delay: 0.8 + index / 10, type: "spring" }}
							>
								<Link
									href={link?.href ?? "#"}
									target={link?.href ? "_blank" : "_self"}
								>
									<div className="rounded-full shadow-lg shadow-gray-400 dark:shadow-gray-700 cursor-pointer p-3 hover:scale-105 ease-in duration-500 bg-white">
										{link?.icon}
									</div>
								</Link>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default About;
