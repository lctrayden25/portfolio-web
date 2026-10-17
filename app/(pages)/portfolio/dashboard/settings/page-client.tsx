"use client";

import Account from "@/components/settings/Account";
import Dev from "@/components/settings/Dev";
import Storage from "@/components/settings/Storage";
import Tags from "@/components/settings/Tags";
import BackButton from "@/components/layout/BackButton";
import SiteHeader from "@/components/layout/SiteHeader";
import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";
import {
	dashboardLink,
	portfolioLink,
	settingsLink,
	settingsPageLinks,
} from "@/lib/frontend/helper/navbarLinks";
import {
	resolveSettingsSection,
	settingsSections,
	settingsSectionUrl,
	StorageFile,
	type SettingsSectionId,
} from "@/lib/frontend/helper/settingsSections";
import { Suspense, useMemo, useState } from "react";
import Visitor from "@/components/settings/Visitor";
import { VisitorData } from "@/lib/backend/mutation/visitorAction";
import type { IconItem } from "@/lib/backend/query/iconQuery";
import type { TagItem } from "@/lib/backend/query/tagQuery";
import Icons from "@/components/settings/Icons";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";


const SettingsPageClient = ({
	initialSection,
	initialFiles,
	initialPageToken,
	storagePrefetched,
	initialVisitorData,
	initialTags,
	initialIcons,
}: {
	initialSection?: string;
	initialFiles: StorageFile[];
	initialPageToken: string | null;
	storagePrefetched: boolean;
	initialVisitorData: VisitorData[] | null;
	initialTags: TagItem[];
	initialIcons: IconItem[];
}) => {
	const [section, setSection] = useState(() =>
		resolveSettingsSection(initialSection)
	);
	// Mount a panel the first time it's opened; keep it mounted afterward.
	const [mounted, setMounted] = useState<Record<SettingsSectionId, boolean>>(
		() => {
			const active = resolveSettingsSection(initialSection);
			return {
				account: active === "account",
				tags: active === "tags",
				storage: active === "storage",
				visitor: active === "visitor",
				dev: active === "dev",
				icons: active === "icons",
			};
		}
	);

	const panels = useMemo(
		() => ({
			account: (
				<Account tagOptions={initialTags.map((tag) => tag.name)} />
			),
			tags: <Tags initialTags={initialTags} />,
			storage: (
				<Storage
					initialFiles={initialFiles}
					initialPageToken={initialPageToken}
					serverPrefetched={storagePrefetched}
				/>
			),
			visitor: <Visitor initialVisitorData={initialVisitorData} />,
			dev: <Dev />,
			icons: (
				<Suspense fallback={<p className="text-zinc-400">Loading icons</p>}>
					<Icons initialIcons={initialIcons} />
				</Suspense>
			),
		}),
		[
			initialFiles,
			initialPageToken,
			storagePrefetched,
			initialVisitorData,
			initialTags,
			initialIcons,
		]
	);

	const selectSection = (id: SettingsSectionId) => {
		if (id === section) return;
		setSection(id);
		setMounted((current) =>
			current[id] ? current : { ...current, [id]: true }
		);
		window.history.replaceState(window.history.state, "", settingsSectionUrl(id));
	};

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={settingsLink.href}
				showLogout
				links={settingsPageLinks}
			/>

			<main className={sitePageMainClass}>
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

						{settingsSections.map((item) =>
							mounted[item.id] ? (
								<div
									key={item.id}
									hidden={section !== item.id}
									className="min-w-0 flex-1"
								>
									{panels[item.id]}
								</div>
							) : null
						)}
					</div>
				</div>
			</main>
		</div>
	);
};

export default SettingsPageClient;
