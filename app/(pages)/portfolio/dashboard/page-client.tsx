"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Image from "next/image";
import { ProjectStatus } from "@/utils/constant";
import BackButton from "@/components/layout/BackButton";
import SiteHeader from "@/components/layout/SiteHeader";
import {
	dashboardLink,
	dashboardPageLinks,
	portfolioLink,
} from "@/lib/frontend/helper/navbarLinks";
// import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";
import { isRenderableImageSrc } from "@/lib/frontend/helper/publicProject";

export type DashboardProject = {
	createdAt: string;
	descriptions: string | string[];
	imageSrc: string;
	name: string;
	tags: string[];
	status?: ProjectStatus;
	updatedAt: string;
	_id: string;
};

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100";

const DashboardPageClient = ({ projects }: { projects: DashboardProject[] }) => {
	const { currentUser } = useSelector((state: any) => state.admin);
	const [listing, setListing] = useState<DashboardProject[]>(projects);
	const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
	const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
	// const { domain } = useApiDomain();

	useEffect(() => {
		setListing(projects);
	}, [projects]);

	const onDelete = useCallback(
		async (id: string) => {
			try {
				const res = await fetch(`/api/project/${id}`, {
					method: "DELETE",
					cache: "no-store",
					credentials: "include",
				});
				const data = await res?.json();
				if (data?.message) {
					setListing((current) => current.filter((list) => list?._id !== id));
					setConfirmDeleteId(null);
				}
			} catch (error) {
				console.log(error);
			}
		},
		[]
	);

	const onDeleteAll = useCallback(async () => {
		try {
			const res = await fetch(`/api/project`, {
				method: "DELETE",
				cache: "no-store",
				credentials: "include",
			});
			const data = await res?.json();
			if (data?.acknowledged) {
				setListing([]);
				setConfirmDeleteAll(false);
				setConfirmDeleteId(null);
			}
		} catch (error) {
			console.log(error);
		}
	}, []);

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={dashboardLink.href}
				showLogout
				links={dashboardPageLinks}
			/>

			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
					<BackButton href={portfolioLink.href} />
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Dashboard
					</p>
					<div className="flex flex-col gap-6 py-4 md:flex-row md:items-end md:justify-between">
						<div>
							<h2 className="text-zinc-100">Projects</h2>
							<p className="mt-3 text-zinc-400">
								{currentUser?.email
									? currentUser.email
									: "Manage published and draft work."}
							</p>
						</div>
						{confirmDeleteAll ? (
							<div className="flex flex-col items-start gap-3 md:items-end">
								<p className="text-sm text-zinc-400">Delete every project?</p>
								<div className="flex items-center gap-6">
									<button
										type="button"
										onClick={() => setConfirmDeleteAll(false)}
										className={`${textButtonClass} text-zinc-400 hover:text-zinc-100`}
									>
										Cancel
									</button>
									<button
										type="button"
										onClick={onDeleteAll}
										className={`${textButtonClass} text-red-400 hover:text-red-100`}
									>
										Confirm delete
									</button>
								</div>
							</div>
						) : (
							<div className="flex items-center gap-6">
								<Link
									href="/portfolio/dashboard/create-project"
									className="text-sm uppercase tracking-[0.18em] text-[#8b7cff]"
								>
									Add project
								</Link>
								{listing.length > 0 ? (
									<button
										type="button"
										onClick={() => {
											setConfirmDeleteId(null);
											setConfirmDeleteAll(true);
										}}
										className={`${textButtonClass} text-red-400 hover:text-red-100`}
									>
										Delete all
									</button>
								) : null}
							</div>
						)}
					</div>

					{listing.length > 0 ? (
						<ul className="project-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
							{listing.map((list) => {
								const published = list?.status === ProjectStatus.Published;
								return (
									<li key={list?._id}>
										<div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
											{isRenderableImageSrc(list?.imageSrc ?? "") ? (
												<Image
													src={list.imageSrc}
													alt=""
													width={560}
													height={350}
													sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
													className="h-full w-full object-cover grayscale brightness-[0.6]"
												/>
											) : null}
											<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(139,124,255,0.45),rgba(0,0,0,0.22)_42%,rgba(0,0,0,0.5))]" />
										</div>
										<div className="mt-4 flex items-baseline justify-between gap-4">
											<h3 className="text-base font-medium tracking-normal text-zinc-100">
												{list?.name}
											</h3>
											<span
												className={`shrink-0 text-xs uppercase tracking-[0.18em] ${published ? "text-zinc-500" : "text-[#8b7cff]"
													}`}
											>
												{published ? "Published" : "Draft"}
											</span>
										</div>
										{confirmDeleteId === list?._id ? (
											<div className="mt-3">
												<p className="text-xs text-zinc-400">
													Delete this project?
												</p>
												<div className="mt-2 flex items-center gap-5">
													<button
														type="button"
														onClick={() => setConfirmDeleteId(null)}
														className={`${textButtonClass} text-xs text-zinc-400 hover:text-zinc-100`}
													>
														Cancel
													</button>
													<button
														type="button"
														onClick={() => onDelete(list._id)}
														className={`${textButtonClass} text-xs text-red-400 hover:text-red-100`}
													>
														Confirm delete
													</button>
												</div>
											</div>
										) : (
											<div className="mt-3 flex items-center gap-5">
												<Link
													href={`/portfolio/dashboard/create-project/${list?._id}`}
													className="text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-[#8b7cff]"
												>
													Edit
												</Link>
												<button
													type="button"
													onClick={() => {
														setConfirmDeleteAll(false);
														setConfirmDeleteId(list._id);
													}}
													className={`${textButtonClass} text-xs text-red-400 hover:text-red-100`}
												>
													Delete
												</button>
											</div>
										)}
									</li>
								);
							})}
						</ul>
					) : (
						<p className="mt-12 text-zinc-400">No projects yet.</p>
					)}
				</div>
			</main>

		</div>
	);
};

export default DashboardPageClient;
