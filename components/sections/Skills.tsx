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
} from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import { BsWordpress, BsBootstrapFill, BsGithub, BsGit } from "react-icons/bs";
import SkillBox from "../SkillBox";

const Skills = () => {
	return (
		<div id="skills" className="w-full lg:h-screen p-5">
			<div className="max-w-[1240px] mx-auto flex flex-col justify-center h-full">
				<p className="text-xl tracking-widest uppercase text-[#5651e5]">
					Skills
				</p>
				<h2 className="py-4">{"What I Use"}</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-8">
					<SkillBox label="JavaScript" icon={<SiJavascript size={40} />} />
					<SkillBox label="TypeScript" icon={<SiTypescript size={40} />} />
					<SkillBox label="React.js" icon={<FaReact size={40} />} />
					<SkillBox label="Node.js" icon={<FaNodeJs size={40} />} />
					<SkillBox label="Next.js" icon={<TbBrandNextjs size={40} />} />
					<SkillBox label="MongoDB" icon={<SiMongodb size={40} />} />
					<SkillBox
						label="Apollo GraphQL"
						icon={<SiApollographql size={40} />}
					/>
					<SkillBox label="PHP" icon={<SiPhp size={40} />} />
					<SkillBox label="MySQL" icon={<SiMysql size={40} />} />
					<SkillBox label="Laravel" icon={<SiLaravel size={40} />} />
					<SkillBox label="WordPress" icon={<BsWordpress size={40} />} />
					<SkillBox label="WooCommerce" icon={<SiWoo size={40} />} />
					<SkillBox label="Jquery" icon={<SiJquery size={40} />} />
					<SkillBox label="AWS" icon={<SiAmazonaws size={40} />} />
					{/* <SkillBox label="Ant Design" icon={<SiAntdesign size={40} />} /> */}
					<SkillBox label="Tailwind CSS" icon={<SiTailwindcss size={40} />} />
					<SkillBox label="Git" icon={<BsGit size={40} />} />
					{/* <SkillBox label="Bootstrap" icon={<BsBootstrapFill size={40} />} /> */}
				</div>
			</div>
		</div>
	);
};

export default Skills;
