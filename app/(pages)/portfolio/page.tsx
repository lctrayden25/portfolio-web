import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import Projects from "@/components/portfolio/Projects";
import PublicNav from "@/components/portfolio/PublicNav";
import Skills from "@/components/portfolio/Skills";
import { getProjects } from "@/actions";

export default async function Portfolio() {
	let projects: unknown = [];
	try {
		projects = (await getProjects()) ?? [];
	} catch (error) {
		console.log(error);
		projects = [];
	}

	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<PublicNav />
			<main>
				<Hero />
				<Skills />
				<Projects projects={projects} />
				<Footer />
			</main>
		</div>
	);
}
