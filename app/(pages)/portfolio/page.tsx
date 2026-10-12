import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import PortfolioStage from "@/components/portfolio/PortfolioStage";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import { hasSession } from "@/lib/backend/helper";
import { getPublishedProjects } from "@/lib/backend/query/projectQuery";
import { getPublicProfile } from "@/lib/backend/query/publicProfileQuery";

export default async function Portfolio() {
	const projects = await getPublishedProjects();
	const publicProfile = await getPublicProfile();
	const loggedIn = await hasSession();

	return (
		<div className="dark flex min-h-screen flex-col bg-[#07080d] text-zinc-100">
			<PortfolioStage
				about={<Hero publicProfile={publicProfile} />}
				skills={<Skills />}
				projects={<Projects projects={projects} />}
				footer={<Footer />}
				loggedIn={loggedIn}
			/>
		</div>
	);
}
