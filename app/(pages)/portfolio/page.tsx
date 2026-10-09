import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import PortfolioStage from "@/components/portfolio/PortfolioStage";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import { getPublishedProjects } from "@/lib/backend/projectQuery";
import { cookies } from "next/headers";

export default async function Portfolio() {
	const projects = await getPublishedProjects();

	return (
		<div className="dark flex min-h-screen flex-col bg-[#07080d] text-zinc-100">
			<PortfolioStage
				about={<Hero />}
				skills={<Skills />}
				projects={<Projects projects={projects} />}
				footer={<Footer />}
				loggedIn={Boolean(cookies().get("token")?.value)}
			/>
		</div>
	);
}
