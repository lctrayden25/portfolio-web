import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import PortfolioStage from "@/components/portfolio/PortfolioStage";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import { hasSession, hasVisitorToken } from "@/lib/backend/helper";
import { getVisitorSession } from "@/lib/backend/mutation/visitorAction";
import { listIcons } from "@/lib/backend/query/iconQuery";
import { getPublishedProjects } from "@/lib/backend/query/projectQuery";
import { getPublicProfile } from "@/lib/backend/query/publicProfileQuery";
import { getSkills } from "@/lib/backend/query/skillQuery";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const profile = await getPublicProfile();
	const title = profile.heading
		? `Portfolio`
		: "Portfolio";
	const description =
		profile.description ||
		profile.subheading ||
		"Software engineer portfolio of Rayden Li.";

	return {
		title,
		description,
		alternates: { canonical: "/portfolio" },
		openGraph: {
			title,
			description,
			url: "/portfolio",
			type: "website",
		},
		twitter: {
			title,
			description,
		},
	};
}

export default async function Portfolio() {
	const projects = await getPublishedProjects();
	const publicProfile = await getPublicProfile();
	const loggedIn = await hasSession();
	const isVisitor = await hasVisitorToken();
	const visitorSession = isVisitor ? await getVisitorSession() : null;
	const skills = await getSkills();
	const icons = await listIcons();

	return (
		<div className="dark flex min-h-screen flex-col bg-[#07080d] text-zinc-100">
			<PortfolioStage
				about={<Hero publicProfile={publicProfile} />}
				skills={<Skills skills={skills} icons={icons} />}
				projects={<Projects projects={projects} isVisitor={isVisitor} loggedIn={loggedIn} />}
				footer={<Footer />}
				loggedIn={loggedIn}
				isVisitor={isVisitor}
				visitorSession={visitorSession}
			/>
		</div>
	);
}
