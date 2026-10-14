import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import PortfolioStage from "@/components/portfolio/PortfolioStage";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import { hasSession, hasVisitorToken } from "@/lib/backend/helper";
import { getPublishedProjects } from "@/lib/backend/query/projectQuery";
import { getPublicProfile } from "@/lib/backend/query/publicProfileQuery";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
	const profile = await getPublicProfile();
	const title = profile.heading
		? `${profile.heading} — ${profile.jobTitle || "Portfolio"}`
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

export default async function Portfolio({ searchParams }: { searchParams: Promise<{ visitorToken: string }> }) {
	const projects = await getPublishedProjects();
	const publicProfile = await getPublicProfile();
	const loggedIn = await hasSession();
	const isVisitor = await hasVisitorToken();
	console.log({ isVisitor, loggedIn })

	const { visitorToken } = await searchParams;

	// Cookie can only be set in the route handler — send the browser there.
	if (visitorToken) {
		redirect(`/api/visitor?visitorToken=${encodeURIComponent(visitorToken)}`);
	}


	return (
		<div className="dark flex min-h-screen flex-col bg-[#07080d] text-zinc-100">
			<PortfolioStage
				about={<Hero publicProfile={publicProfile} />}
				skills={<Skills />}
				projects={<Projects projects={projects} isVisitor={isVisitor} loggedIn={loggedIn} />}
				footer={<Footer />}
				loggedIn={loggedIn}
				isVisitor={isVisitor}
			/>
		</div>
	);
}
