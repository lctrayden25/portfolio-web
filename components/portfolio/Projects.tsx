import AccessNotice from "@/components/layout/AccessNotice";
import { sitePortfolioSectionClass } from "@/components/layout/SiteHeaderShell";
import ProjectDialog from "@/components/portfolio/ProjectDialog";
import { toPublicProjects } from "@/lib/frontend/helper/publicProject";

type ProjectsProps = {
	projects: unknown;
	isVisitor: boolean;
	loggedIn: boolean;
};

export default function Projects({ projects, isVisitor, loggedIn }: ProjectsProps) {
	const list = toPublicProjects(projects);
	const canAccess = isVisitor || loggedIn;

	return (
		<section id="projects" className={sitePortfolioSectionClass}>
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Projects
				</p>
				{canAccess ? (
					<>
						<h2 className="py-4 text-zinc-100">{"What I've Built"}</h2>
						{list.length === 0 ? (
							<p className="text-zinc-400">No published projects yet.</p>
						) : (
							<ProjectDialog projects={list} />
						)}
					</>
				) : (
					<AccessNotice
						title="Restricted"
						description="Sorry, you are not authorized to view this page. Open a valid visitor link to unlock the project list."
						actionHref="/"
						actionLabel="Back to home"
					/>
				)}
			</div>
		</section>
	);
}
