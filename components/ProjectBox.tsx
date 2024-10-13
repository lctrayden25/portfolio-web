import React, { Ref, useRef } from "react";
import { Url } from "url";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

type ProjectBoxProps = {
	imageSrc: string;
	name: string;
	url?: Url | string;
	tags?: string | string[] | React.ReactNode;
	onOpen?: (data?: any) => void;
	isLoading?: boolean;
};

const ProjectBox = ({
	imageSrc,
	name,
	url,
	tags,
	onOpen = (data?: any) => undefined,
	isLoading,
}: ProjectBoxProps) => {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["0 1", "1.33 1"],
	});

	const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
	return (
		<motion.div
			ref={ref}
			style={{
				scale: scaleProgress,
				opacity: scaleProgress,
			}}
		>
			<div
				className={`relative flex items-center justify-center h-max-[300px] h-full w-full shadow-xl shadow-gray-400 dark:shadow-black dark:bg-gray-900 rounded-2xl p-4 group hover:bg-gradient-to-r from-[#5651e5] to-[#709dff] ${
					isLoading && "animate-pulse"
				}`}
			>
				<Image
					src={imageSrc}
					alt={name}
					width="560"
					height="280"
					className="rounded-xl group-hover:opacity-10 w-full max-h-[180px] sm:max-h-[280px] md:max-h-[180px] object-contain"
				/>
				<div className="hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-full">
					<h3 className="text-xl text-white tracking-wider text-center">
						{name}
					</h3>
					<div className="pb-10 pt-2 text-white text-center">{tags}</div>
					<div
						className="text-center py-2 rounded-lg bg-white text-gray-700 font-bold text-sm cursor-pointer max-w-[160px] max-h-[100px] mx-auto"
						onClick={onOpen}
					>
						{"More Info"}
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default ProjectBox;
