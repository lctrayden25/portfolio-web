import React from "react";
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
	SiJquery,
	SiSpringboot,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandNextjs } from "react-icons/tb";
import { BsWordpress, BsGit } from "react-icons/bs";
import SkillBox, { SkillBoxProps } from "../SkillBox";

const data: SkillBoxProps[] = [
	{
		label: "JavaScript",
		icon: <SiJavascript size={40} />,
	},
	{
		label: "TypeScript",
		icon: <SiTypescript size={40} />,
	},
	{
		label: "React.js",
		icon: <FaReact size={40} />,
	},
	{
		label: "Node.js",
		icon: <FaNodeJs size={40} />,
	},
	{
		label: "Next.js",
		icon: <TbBrandNextjs size={40} />,
	},
	{
		label: "MongoDB",
		icon: <SiMongodb size={40} />,
	},
	{
		label: "Apollo GraphQL",
		icon: <SiApollographql size={40} />,
	},
	{
		label: "Java",
		icon: <FaJava size={40} />,
	},
	{
		label: "Spring Boot",
		icon: <SiSpringboot size={40} />,
	},
	{
		label: "PHP",
		icon: <SiPhp size={40} />,
	},
	{
		label: "MySQL",
		icon: <SiMysql size={40} />,
	},
	{
		label: "Laravel",
		icon: <SiLaravel size={40} />,
	},
	{
		label: "WordPress",
		icon: <BsWordpress size={40} />,
	},
	{
		label: "WooCommerce",
		icon: <SiWoo size={40} />,
	},
	{
		label: "AWS",
		icon: <SiAmazonaws size={40} />,
	},
	// {
	// 	label: "jQuery",
	// 	icon: <SiJquery size={40} />,
	// },
	{
		label: "Git",
		icon: <BsGit size={40} />,
	},
];

const Skills = () => {
	return (
		<div id="skills" className="w-full lg:h-screen p-5">
			<div className="max-w-[1240px] mx-auto flex flex-col justify-center h-full">
				<p className="text-xl tracking-widest uppercase text-[#5651e5]">
					Skills
				</p>
				<h2 className="py-4">{"What I Use"}</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-8">
					{data?.map((skill) => (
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
