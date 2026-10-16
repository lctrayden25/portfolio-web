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
import { useMemo, useState } from "react";
import Visitor from "@/components/settings/Visitor";
import { VisitorData } from "@/lib/backend/mutation/visitorAction";
import type { TagItem } from "@/lib/backend/query/tagQuery";

type StorageFile = { name: string; url: string };

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const settingsSections = [
	{ id: "account", label: "Account" },
	{ id: "tags", label: "Tags" },
	{ id: "storage", label: "Storage" },
	{ id: "visitor", label: "Visitor" },
] as const;

type SectionId = (typeof settingsSections)[number]["id"];

function resolveSection(value: string | null | undefined): SectionId {
	return (
		settingsSections.find((item) => item.id === value)?.id ??
		settingsSections[0].id
	);
}

function sectionUrl(id: SectionId) {
	const url = new URL(window.location.href);
	if (id === settingsSections[0].id) {
		url.searchParams.delete("section");
	} else {
		url.searchParams.set("section", id);
	}
	return `${url.pathname}${url.search}`;
}

const SettingsPageClient = ({
	initialSection,
	initialFiles,
	initialPageToken,
	initialVisitorData,
	initialTags,
}: {
	initialSection?: string;
	initialFiles: StorageFile[];
	initialPageToken: string | null;
	initialVisitorData: VisitorData[] | null;
	initialTags: TagItem[];
}) => {
	const [section, setSection] = useState(() => resolveSection(initialSection));

	// Keep panel instances stable so tab switches don't remount and flash.
	const panels = useMemo(
		() => ({
			account: <Account />,
			tags: <Tags initialTags={initialTags} />,
			storage: (
				<Storage
					initialFiles={initialFiles}
					initialPageToken={initialPageToken}
				/>
			),
			visitor: <Visitor initialVisitorData={initialVisitorData} />,
		}),
		[initialFiles, initialPageToken, initialVisitorData, initialTags]
	);

	const selectSection = (id: SectionId) => {
		if (id === section) return;
		setSection(id);
		// Update the URL without a Next.js navigation / RSC refetch.
		window.history.replaceState(window.history.state, "", sectionUrl(id));
	};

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
										onClick={() => selectSection(item.id)}
										className={`${textButtonClass} py-2 text-left ${current ? "text-[#8b7cff]" : "text-zinc-400 hover:text-zinc-100"}`}
									>
										{item.label}
									</button>
								);
							})}
						</nav>

						{settingsSections.map((item) => (
							<div
								key={item.id}
								hidden={section !== item.id}
								className="min-w-0 flex-1"
							>
								{panels[item.id]}
							</div>
						))}
					</div>
				</div>
			</main>
		</div>
	);
};

export default SettingsPageClient;
