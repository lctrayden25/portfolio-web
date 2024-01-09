import { circOut, motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

export interface SkillBoxProps {
	label: string;
	icon: React.ReactNode;
	size?: number;
}

const SkillBox = ({ label, icon, size }: SkillBoxProps) => {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["0 1", "1.33 1"],
	});

	const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
	return (
		<motion.div
			style={{
				opacity: scaleProgress,
				// scale: scaleProgress,
			}}
			ref={ref}
		>
			<div className="p-3 sm:p-4 md:p-6 shadow-xl rounded-xl hover:scale-105 ease-in duration-300 cursor-pointer">
				<div className="grid grid-cols-2 justify-center items-center">
					<div className="m-auto">{icon}</div>
					<div className="flex flex-col items-baseline justify-center">
						<h3>{label}</h3>
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default SkillBox;
