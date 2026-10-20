"use client";

import DeleteConfirmButton from "@/components/DeleteConfirmButton";
import BackButton from "@/components/layout/BackButton";
import SiteHeader from "@/components/layout/SiteHeader";
import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";
import {
	dashboardSectionUrl,
	dashboardSections,
	type DashboardSectionId,
} from "@/lib/frontend/helper/dashboardSections";
import { isRenderableImageSrc } from "@/lib/frontend/helper/publicProject";
import {
	dashboardLink,
	dashboardPageLinks,
	portfolioLink,
} from "@/lib/frontend/helper/navbarLinks";
import { ProjectStatus } from "@/utils/constant";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";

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
	const [listing, setListing] = useState<DashboardProject[]>(projects);
	const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

	useEffect(() => {
		(async () => {
			const res = await fetch(`/api/project`, {
				method: "GET",
				cache: "no-store",
				credentials: "include",
			});
			const data = await res?.json();
			if (data) {
				setListing(data);
			}
		})();
	}, [projects]);

	const onDelete = useCallback(async (id: string) => {
		try {
			const res = await fetch(`/api/project/${id}`, {
				method: "DELETE",
				cache: "no-store",
				credentials: "include",
			});
			const data = await res?.json();
			if (data?.message) {
				setListing((current) => current.filter((list) => list?._id !== id));
				return;
			}
			return { error: "Could not delete project" };
		} catch (error) {
			console.log(error);
			return { error: "Could not delete project" };
		}
	}, []);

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
				return;
			}
			return { error: "Could not delete projects" };
		} catch (error) {
			console.log(error);
			return { error: "Could not delete projects" };
		}
	}, []);

	const selectSection = (id: DashboardSectionId) => {
		if (id === section) return;
		setSection(id);
		setConfirmDelete(null);
		window.history.replaceState(
			window.history.state,
			"",
			dashboardSectionUrl(id)
		);
	};

	const projectActions =
		listing.length > 0 ? (
			<DeleteConfirmButton
				message="Delete every project?"
				label="Delete all"
				size="sm"
				align="end"
				confirming={confirmDelete === "all"}
				onConfirmingChange={(open) => setConfirmDelete(open ? "all" : null)}
				idleActions={
					<Link
						href="/portfolio/dashboard/create-project"
						className="text-sm uppercase tracking-[0.18em] text-[#8b7cff]"
					>
						Add project
					</Link>
				}
				onConfirm={onDeleteAll}
			/>
		) : (
			<Link
				href="/portfolio/dashboard/create-project"
				className="text-sm uppercase tracking-[0.18em] text-[#8b7cff]"
			>
				Add project
			</Link>
		);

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
							<div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
								<div>
									<h3 className="text-xl font-medium tracking-normal text-zinc-100">
										Projects
									</h3>
									<p className="mt-3 text-zinc-400">
										Manage published and draft work.
									</p>
								</div>
								{projectActions}
							</div>

							{listing.length > 0 ? (
								<ul className="project-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
									{listing.map((list) => {
										const published =
											list?.status === ProjectStatus.Published;
										return (
											<li key={list?._id} className="group">
												<div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
													{isRenderableImageSrc(list?.imageSrc ?? "") ? (
														<Image
															src={list.imageSrc}
															alt=""
															fill
															sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
															className="object-cover grayscale brightness-75 transition-[filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:brightness-100 group-hover:grayscale-0 motion-reduce:transition-none"
														/>
													) : null}
													<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(139,124,255,0.28),rgba(139,124,255,0.1)_46%,rgba(0,0,0,0.22))] transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-40 motion-reduce:transition-none" />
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
												<DeleteConfirmButton
													className="mt-3"
													message="Delete this project?"
													confirming={confirmDelete === list?._id}
													onConfirmingChange={(open) =>
														setConfirmDelete(open ? list._id : null)
													}
													idleActions={
														<Link
															href={`/portfolio/dashboard/create-project/${list?._id}`}
															className="text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-[#8b7cff]"
														>
															Edit
														</Link>
													}
													onConfirm={() => onDelete(list._id)}
												/>
											</li>
										);
									})}
								</ul>
							) : (
								<p className="mt-12 text-zinc-400">No projects yet.</p>
							)}
						</div>

						<div
							hidden={section !== "job-experience"}
							className="min-w-0 flex-1"
						/>
					</div>
				</div>
			</main>
		</div>
	);
};

export default DashboardPageClient;
