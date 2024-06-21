import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaReact, FaNodeJs } from "react-icons/fa";
import {
	SiMongodb,
	SiJavascript,
	SiPhp,
	// SiAntdesign,
	// SiChakraui,
	SiTypescript,
	SiTailwindcss,
	SiLaravel,
	SiAmazonaws,
	SiMysql,
	SiApollographql,
	SiWoo,
	SiFirebase,
	SiJquery,
	SiSpringboot,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandNextjs } from "react-icons/tb";
import { BsWordpress, BsGit } from "react-icons/bs";
import SkillBox, { SkillBoxProps } from "../SkillBox";
import { useMediaQuery } from "@/lib/frontend/hooks/useMediaQuery";


const Skills = () => {
	const isMdQuery = useMediaQuery("(min-width: 768px)");

	const skillData = useMemo((): SkillBoxProps[] => {
		const SIZE = isMdQuery ? 40 : 35;

		const data: SkillBoxProps[] = [
			{
				label: "JavaScript",
				icon: <SiJavascript size={SIZE} />,
			},
			{
				label: "TypeScript",
				icon: <SiTypescript size={SIZE} />,
			},
			{
				label: "React.js",
				icon: <FaReact size={SIZE} />,
			},
			{
				label: "Node.js",
				icon: <FaNodeJs size={SIZE} />,
			},
			{
				label: "Next.js",
				icon: <TbBrandNextjs size={SIZE} />,
			},
			{
				label: "MongoDB",
				icon: <SiMongodb size={SIZE} />,
			},
			{
				label: "Apollo GraphQL",
				icon: <SiApollographql size={SIZE} />,
			},
			{
				label: "Java",
				icon: <FaJava size={SIZE} />,
			},
			{
				label: "Spring Boot",
				icon: <SiSpringboot size={SIZE} />,
			},
			{
				label: "PHP",
				icon: <SiPhp size={SIZE} />,
			},
			{
				label: "MySQL",
				icon: <SiMysql size={SIZE} />,
			},
			{
				label: "Laravel",
				icon: <SiLaravel size={SIZE} />,
			},
			{
				label: "WordPress",
				icon: <BsWordpress size={SIZE} />,
			},
			{
				label: "Firebase",
				icon: <SiFirebase size={SIZE} />,
			},
			{
				label: "AWS",
				icon: <SiAmazonaws size={SIZE} />,
			},
			// {
			// 	label: "jQuery",
			// 	icon: <SiJquery size={SIZE} />,
			// },
			{
				label: "Git",
				icon: <BsGit size={SIZE} />,
			},
		];

		return data;
	}, [isMdQuery]);

	return (
		<div id="skills" className="w-full lg:h-screen p-5 py-16">
			<div className="max-w-[1240px] mx-auto flex flex-col justify-center h-full 2xl:px-5">
				<p className="text-xl tracking-widest uppercase text-[#5651e5]">
					Skills
				</p>
				<h2 className="py-4 dark:text-white">{"What I Use"}</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-7">
					{skillData?.map((skill) => (
						<SkillBox
							key={skill?.label}
							label={skill?.label}
							icon={skill?.icon}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default Skills;
