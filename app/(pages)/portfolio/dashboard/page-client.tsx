"use client";

import JobExperience from "@/components/dashboard/JobExperience";
import Projects, {
	type DashboardProject,
} from "@/components/dashboard/Projects";
import BackButton from "@/components/layout/BackButton";
import SiteHeader from "@/components/layout/SiteHeader";
import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";
import {
	dashboardSectionUrl,
	dashboardSections,
	type DashboardSectionId,
} from "@/lib/frontend/helper/dashboardSections";
import {
	dashboardLink,
	dashboardPageLinks,
	portfolioLink,
} from "@/lib/frontend/helper/navbarLinks";
import { useState } from "react";
import { useSelector } from "react-redux";

export type { DashboardProject };

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const DashboardPageClient = ({
	projects,
	initialSection,
}: {
	projects: DashboardProject[];
	initialSection: DashboardSectionId;
}) => {
	const { currentUser } = useSelector((state: any) => state.admin);
	const [section, setSection] = useState<DashboardSectionId>(initialSection);

	const selectSection = (id: DashboardSectionId) => {
		if (id === section) return;
		setSection(id);
		window.history.replaceState(
			window.history.state,
			"",
			dashboardSectionUrl(id)
		);
	};

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={dashboardLink.href}
				showLogout
				links={dashboardPageLinks}
			/>

			<main className={sitePageMainClass}>
				<div className="mx-auto max-w-[1120px]">
					<BackButton href={portfolioLink.href} />
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Dashboard
					</p>
					<div className="max-w-xl py-4">
						<h2 className="text-zinc-100">Dashboard</h2>
						{currentUser?.email ? (
							<p className="mt-3 text-zinc-400">{currentUser.email}</p>
						) : null}
					</div>

					<div className="mt-12 flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
						<nav
							aria-label="Dashboard"
							className="flex shrink-0 gap-6 overflow-x-auto border-b border-zinc-800 pb-4 md:sticky md:top-36 md:z-10 md:w-max md:flex-col md:gap-1 md:overflow-visible md:border-b-0 md:border-r md:pb-0 md:pr-8"
						>
							{dashboardSections.map((item) => {
								const current = section === item.id;
								return (
									<button
										key={item.id}
										type="button"
										aria-current={current ? "true" : undefined}
										onClick={() => selectSection(item.id)}
										className={`${textButtonClass} whitespace-nowrap py-2 text-left ${current ? "text-[#8b7cff]" : "text-zinc-400 hover:text-zinc-100"}`}
									>
										{item.label}
									</button>
								);
							})}
						</nav>

						<div
							hidden={section !== "projects"}
							className="min-w-0 flex-1"
						>
							<Projects
								projects={projects}
								active={section === "projects"}
							/>
						</div>

						<div
							hidden={section !== "job-experience"}
							className="min-w-0 flex-1"
						>
							<JobExperience />
						</div>
					</div>
				</div>
			</main>
		</div>
	);
};

export default DashboardPageClient;
