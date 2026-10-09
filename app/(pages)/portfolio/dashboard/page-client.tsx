"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Image from "next/image";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { ProjectStatus } from "@/utils/constant";
import { withAuth } from "@/lib/frontend/AuthWrapper";
import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";
import { isRenderableImageSrc } from "@/components/portfolio/publicProject";

export type DashboardProject = {
	createdAt: string;
	descriptions: string | string[];
	imageSrc: string;
	name: string;
	tags: string | string[];
	status?: ProjectStatus;
	updatedAt: string;
	_id: string;
};

const navLinkClass =
	"text-sm uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-[#8b7cff]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm normal-case tracking-[0.18em] shadow-none hover:opacity-100";

const DashboardPageClient = ({ projects }: { projects: DashboardProject[] }) => {
	const { currentUser } = useSelector((state: any) => state.admin);
	const [listing, setListing] = useState<DashboardProject[]>(projects);
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const [navOpen, setNavOpen] = useState(false);
	const { domain } = useApiDomain();

	useEffect(() => {
		setListing(projects);
	}, [projects]);

	const onDelete = useCallback(
		async (id: string) => {
			try {
				const res = await fetch(`${domain}/api/project/${id}`, {
					method: "DELETE",
					cache: "no-store",
					credentials: "include",
				});
				const data = await res?.json();
				if (data?.message) {
					setListing((current) => current.filter((list) => list?._id !== id));
				}
			} catch (error) {
				console.log(error);
			}
		},
		[domain]
	);

	const onDeleteAll = useCallback(async () => {
		try {
			const res = await fetch(`${domain}/api/project`, {
				method: "DELETE",
				cache: "no-store",
				credentials: "include",
			});
			const data = await res?.json();
			if (data?.acknowledged) {
				setListing([]);
				setIsOpen(false);
			}
		} catch (error) {
			console.log(error);
		}
	}, [domain]);

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<header className="border-b border-zinc-800 bg-[#07080d]">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5">
					<Link
						href="/portfolio"
						className="text-sm tracking-[0.2em] text-zinc-100"
					>
						Rayden Li
					</Link>
					<nav className="hidden items-center gap-8 md:flex">
						<Link href="/portfolio" className={navLinkClass}>
							Portfolio
						</Link>
						<Link href="/portfolio/dashboard/logs" className={navLinkClass}>
							Logs
						</Link>
						<Link href="/portfolio/dashboard/firebase" className={navLinkClass}>
							Storage
						</Link>
					</nav>
					<button
						type="button"
						className="rounded-none border border-zinc-700 bg-transparent bg-none p-3 text-zinc-100 shadow-none md:hidden"
						aria-expanded={navOpen}
						aria-label={navOpen ? "Close menu" : "Open menu"}
						onClick={() => setNavOpen((value) => !value)}
					>
						{navOpen ? (
							<AiOutlineClose size={22} />
						) : (
							<AiOutlineMenu size={22} />
						)}
					</button>
				</div>
				{navOpen ? (
					<nav className="border-t border-zinc-800 px-5 py-6 md:hidden">
						<Link href="/portfolio" className={`${navLinkClass} block py-3`}>
							Portfolio
						</Link>
						<Link
							href="/portfolio/dashboard/logs"
							className={`${navLinkClass} block py-3`}
						>
							Logs
						</Link>
						<Link
							href="/portfolio/dashboard/firebase"
							className={`${navLinkClass} block py-3`}
						>
							Storage
						</Link>
					</nav>
				) : null}
			</header>

			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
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
									onClick={() => setIsOpen(true)}
									className={`${textButtonClass} uppercase text-zinc-400 hover:text-zinc-100`}
								>
									Delete all
								</button>
							) : null}
						</div>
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
										<div className="mt-3 flex gap-5">
											<Link
												href={`/portfolio/dashboard/create-project/${list?._id}`}
												className="text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-[#8b7cff]"
											>
												Edit
											</Link>
											<button
												type="button"
												onClick={() => onDelete(list?._id)}
												className={`${textButtonClass} text-xs uppercase text-zinc-500 hover:text-zinc-100`}
											>
												Delete
											</button>
										</div>
									</li>
								);
							})}
						</ul>
					) : (
						<p className="mt-12 text-zinc-400">No projects yet.</p>
					)}
				</div>
			</main>

			{isOpen ? (
				<div
					onClick={() => setIsOpen(false)}
					className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4"
				>
					<div
						role="dialog"
						aria-modal="true"
						aria-labelledby="delete-all-title"
						onClick={(event) => event.stopPropagation()}
						className="w-full max-w-lg border border-zinc-800 bg-[#0e1016] p-8"
					>
						<h3 id="delete-all-title" className="text-2xl text-zinc-100">
							Delete all projects
						</h3>
						<p className="mt-4 leading-7 text-zinc-400">
							This removes every project. This cannot be undone.
						</p>
						<div className="mt-8 flex justify-end gap-6">
							<button
								type="button"
								onClick={() => setIsOpen(false)}
								className={`${textButtonClass} text-zinc-400 hover:text-zinc-100`}
							>
								Cancel
							</button>
							<button
								type="button"
								onClick={onDeleteAll}
								className={`${textButtonClass} text-[#8b7cff]`}
							>
								Delete all
							</button>
						</div>
					</div>
				</div>
			) : null}
		</div>
	);
};

export default withAuth(DashboardPageClient);
