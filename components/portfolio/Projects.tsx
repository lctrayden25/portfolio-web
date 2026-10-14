import ProjectDialog from "@/components/portfolio/ProjectDialog";
import { toPublicProjects } from "@/lib/frontend/helper/publicProject";
import { portfolioLink } from "@/lib/frontend/helper/navbarLinks";
import Link from "next/link";
import { AiOutlineLock } from "react-icons/ai";

const actionClass =
	"inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd]";

type ProjectsProps = {
	projects: unknown;
	isVisitor: boolean;
	loggedIn: boolean;
};

export default function Projects({ projects, isVisitor, loggedIn }: ProjectsProps) {
	const list = toPublicProjects(projects);
	const canAccess = isVisitor || loggedIn;

	return (
		<section id="projects" className="px-5 pb-16 pt-36 md:pb-24 md:pt-44">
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
					<>
						<h2 className="py-4 text-zinc-100">Restricted</h2>
						<div className="mt-4 max-w-xl border border-zinc-800 bg-[#0e1016] px-6 py-8">
							<div className="flex flex-col items-start gap-4">
								<span className="text-[#8b7cff]">
									<AiOutlineLock size={20} aria-hidden />
								</span>
								<div>
									<p className="text-sm uppercase tracking-[0.18em] text-zinc-300">
										Access required
									</p>
									<p className="mt-3 leading-7 text-zinc-400">
										Sorry, you are not authorized to view this page. Open a
										valid visitor link to unlock the project list.
									</p>
								</div>
								<Link href={`/`} className={`mt-2 ${actionClass}`}>
									Back to home
								</Link>
							</div>
						</div>
					</>
				)}
			</div>
		</section>
	);
}

