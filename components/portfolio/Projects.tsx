import ProjectDialog from "@/components/portfolio/ProjectDialog";
import { toPublicProjects } from "@/components/portfolio/publicProject";

type ProjectsProps = {
	projects: unknown;
};

export default function Projects({ projects }: ProjectsProps) {
	const list = toPublicProjects(projects);

	return (
		<section id="projects" className="px-5 py-24">
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Projects
				</p>
				<h2 className="py-4 text-zinc-100">{"What I've Bulit"}</h2>
				{list.length === 0 ? (
					<p className="text-zinc-400">No published projects yet.</p>
				) : (
					<ProjectDialog projects={list} />
				)}
			</div>
		</section>
	);
}
