import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import PortfolioStage from "@/components/portfolio/PortfolioStage";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import { getProjects } from "@/actions";
import { cookies } from "next/headers";

export default async function Portfolio() {
	let projects: unknown = [];
	try {
		projects = (await getProjects()) ?? [];
	} catch (error) {
		console.log(error);
		projects = [];
	}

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
