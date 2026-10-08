import { FaJava, FaNodeJs, FaReact } from "react-icons/fa";
import {
	SiAmazonaws,
	SiApollographql,
	SiFirebase,
	SiJavascript,
	SiLaravel,
	SiMongodb,
	SiMysql,
	SiPhp,
	SiSpringboot,
	SiTypescript,
} from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import { BsGit, BsWordpress } from "react-icons/bs";

const skills = [
	{ label: "JavaScript", icon: <SiJavascript /> },
	{ label: "TypeScript", icon: <SiTypescript /> },
	{ label: "React.js", icon: <FaReact /> },
	{ label: "Node.js", icon: <FaNodeJs /> },
	{ label: "Next.js", icon: <TbBrandNextjs /> },
	{ label: "MongoDB", icon: <SiMongodb /> },
	{ label: "Apollo GraphQL", icon: <SiApollographql /> },
	{ label: "Java", icon: <FaJava /> },
	{ label: "Spring Boot", icon: <SiSpringboot /> },
	{ label: "PHP", icon: <SiPhp /> },
	{ label: "MySQL", icon: <SiMysql /> },
	{ label: "Laravel", icon: <SiLaravel /> },
	{ label: "WordPress", icon: <BsWordpress /> },
	{ label: "Firebase", icon: <SiFirebase /> },
	{ label: "AWS", icon: <SiAmazonaws /> },
	{ label: "Git", icon: <BsGit /> },
];

export default function Skills() {
	return (
		<section id="skills" className="px-5 py-24">
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Skills
				</p>
				<h2 className="py-4 text-zinc-100">What I Use</h2>
				<ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
					{skills.map((skill) => (
						<li
							key={skill.label}
							className="flex items-center gap-3 border border-zinc-800 bg-[#0e1016] px-4 py-4 text-zinc-100 hover:border-[#8b7cff] [&_svg]:h-8 [&_svg]:w-8 md:[&_svg]:h-10 md:[&_svg]:w-10"
						>
							{skill.icon}
							<span className="text-sm">{skill.label}</span>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
