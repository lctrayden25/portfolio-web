'use client';
import { sitePortfolioSectionClass } from "@/components/layout/SiteHeaderShell";
import { FaNodeJs, FaReact } from "react-icons/fa";
import {
	SiAmazonaws,
	SiApollographql,
	SiDocker,
	SiExpress,
	SiFirebase,
	SiGooglecloud,
	SiJavascript,
	SiLaravel,
	SiMongodb,
	SiMysql,
	SiNestjs,
	SiPhp,
	SiSpringboot,
	SiTypescript,
} from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import { BsGit, BsWordpress } from "react-icons/bs";
import { IconItem } from "@/lib/backend/query/iconQuery";
import { IconPreview } from "@/lib/frontend/helper/iconPacks";

const skills = [
	{ label: "TypeScript", icon: <SiTypescript /> },
	{ label: "JavaScript", icon: <SiJavascript /> },
	{ label: "React.js", icon: <FaReact /> },
	{ label: "Node.js", icon: <FaNodeJs /> },
	{ label: "Next.js", icon: <TbBrandNextjs /> },
	{ label: "Nest.js", icon: <SiNestjs /> },
	{ label: "MongoDB", icon: <SiMongodb /> },
	{ label: "Apollo GraphQL", icon: <SiApollographql /> },
	{ label: "Java Spring Boot", icon: <SiSpringboot /> },
	{ label: "PHP", icon: <SiPhp /> },
	{ label: "MySQL", icon: <SiMysql /> },
	{ label: "PHP Laravel", icon: <SiLaravel /> },
	{ label: "WordPress", icon: <BsWordpress /> },
	{ label: "Firebase", icon: <SiFirebase /> },
	{ label: "Google Cloud Platform", icon: <SiGooglecloud /> },
	{ label: "Amazon Web Services", icon: <SiAmazonaws /> },
	{ label: "Git", icon: <BsGit /> },
	{ label: "Docker", icon: <SiDocker /> },
	{ label: "Express.js", icon: <SiExpress /> },
];

const ICON_LIST_CLASS = "flex items-center gap-3 border-b border-zinc-800 py-4 text-zinc-300 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 [&_svg]:text-zinc-500"

const NoIcon = ({ skill }: { skill: string }) => {
	return <li key={skill} className={ICON_LIST_CLASS}>
		<span className="text-sm tracking-wide">{skill}</span>
	</li>
}

export default function Skills({ skills, icons }: { skills: string[], icons: IconItem[] }) {

	return (
		<section id="skills" className={sitePortfolioSectionClass}>
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Skills
				</p>
				<h2 className="py-4 text-zinc-100">What I Use</h2>
				<ul className="mt-8 grid grid-cols-1 border-t border-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
					{skills.map((skill) => {
						const icon = icons.find((icon) => icon.name === skill);

						if (!icon) return <NoIcon key={skill} skill={skill} />

						return <li
							key={icon.id}
							className={ICON_LIST_CLASS}
						>
							<IconPreview pack={icon.pack} icon={icon.icon} />
							<span className="text-sm tracking-wide">{icon.name}</span>
						</li>
					})}
				</ul>
			</div>
		</section>
	);
}
