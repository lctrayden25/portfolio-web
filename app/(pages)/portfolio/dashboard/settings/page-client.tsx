"use client";

import Account from "@/components/settings/Account";
import Storage from "@/components/settings/Storage";
import Tags from "@/components/settings/Tags";
import BackButton from "@/components/layout/BackButton";
import SiteHeader from "@/components/layout/SiteHeader";
import {
	dashboardLink,
	portfolioLink,
	settingsLink,
	settingsPageLinks,
} from "@/lib/frontend/helper/navbarLinks";
import { useState, type ReactNode } from "react";
import Visitor from "@/components/settings/Visitor";
import { VisitorData } from "@/lib/backend/mutation/visitorAction";


type StorageFile = { name: string; url: string };

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const SettingsPageClient = ({
	initialSection,
	initialFiles,
	initialPageToken,
	initialVisitorData,
}: {
	initialSection?: string;
	initialFiles: StorageFile[];
	initialPageToken: string | null;
	initialVisitorData: VisitorData[] | null;
}) => {
	const settingsSections: {
		id: string;
		label: string;
		panel: ReactNode;
	}[] = [
			{ id: "account", label: "Account", panel: <Account /> },
			{ id: "tags", label: "Tags", panel: <Tags /> },
			{
				id: "storage",
				label: "Storage",
				panel: (
					<Storage
						initialFiles={initialFiles}
						initialPageToken={initialPageToken}
					/>
				),
			},
			{
				id: "visitor",
				label: "Visitor",
				panel: <Visitor initialVisitorData={initialVisitorData} />
			}
		];
	const initial =
		settingsSections.find((item) => item.id === initialSection)?.id ??
		settingsSections[0].id;
	const [section, setSection] = useState(initial);
	const active =
		settingsSections.find((item) => item.id === section) ?? settingsSections[0];

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={settingsLink.href}
				showLogout
				links={settingsPageLinks}
			/>

			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
					<BackButton href={dashboardLink.href} />
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Dashboard
					</p>
					<div className="max-w-xl py-4">
						<h2 className="text-zinc-100">Settings</h2>
						<p className="mt-3 text-zinc-400">
							Manage your account and site data.
						</p>
					</div>

					<div className="mt-12 flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
						<nav
							aria-label="Settings"
							className="flex shrink-0 gap-6 overflow-x-auto border-b border-zinc-800 pb-4 md:sticky md:top-36 md:z-10 md:w-44 md:flex-col md:gap-1 md:overflow-visible md:border-b-0 md:border-r md:pb-0 md:pr-8"
						>
							{settingsSections.map((item) => {
								const current = section === item.id;
								return (
									<button
										key={item.id}
										type="button"
										aria-current={current ? "true" : undefined}
										onClick={() => setSection(item.id)}
										className={`${textButtonClass} py-2 text-left ${current ? "text-[#8b7cff]" : "text-zinc-400 hover:text-zinc-100"}`}
									>
										{item.label}
									</button>
								);
							})}
						</nav>

						{active.panel}
					</div>
				</div>
			</main>
		</div>
	);
};

export default SettingsPageClient;
