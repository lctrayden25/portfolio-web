"use client";
import { motion } from "framer-motion";
import React from "react";

const variants = {
	hidden: { opacity: 0, x: -200, y: 0 },
	enter: { opacity: 1, x: 0, y: 0 },
};

const AnimateWrapper = ({ children }: { children: React.ReactNode }) => {
	return (
		<motion.main
			variants={variants}
			initial="hidden"
			animate="enter"
			transition={{ type: "ease-in", duration: "0.5" }}
		>
			{children}
		</motion.main>
	);
};

export default AnimateWrapper;
