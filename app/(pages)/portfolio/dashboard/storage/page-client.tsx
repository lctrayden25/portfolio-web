"use client";
import React, { useCallback, useState } from "react";
import Image from "next/image";
import { isRenderableImageSrc } from "@/lib/frontend/helper/publicProject";
import SiteHeader from "@/components/layout/SiteHeader";

type StorageFile = { name: string; url: string };

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const StorageClient = ({
	initialFiles,
	initialPageToken,
}: {
	initialFiles: StorageFile[];
	initialPageToken: string | null;
}) => {
	const [isLoading, setIsLoading] = useState(false);
	const [imageFiles, setImageFiles] = useState<StorageFile[]>(initialFiles);
	const [pageToken, setPageToken] = useState<string | null>(initialPageToken);

	const fetchPage = useCallback(async (token?: string) => {
		const query = token ? `?pageToken=${encodeURIComponent(token)}` : "";
		const res = await fetch(`/api/storage${query}`, {
			method: "GET",
			credentials: "include",
			cache: "no-store",
		});
		const data = await res.json();
		if (!res.ok || !Array.isArray(data?.files)) {
			throw new Error("list failure");
		}
		return {
			files: data.files as StorageFile[],
			nextPageToken: (data.nextPageToken as string | null) ?? null,
		};
	}, []);

	const refresh = useCallback(async () => {
		setIsLoading(true);
		try {
			const page = await fetchPage();
			setImageFiles(page.files);
			setPageToken(page.nextPageToken);
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	}, [fetchPage]);

	const loadMore = useCallback(async () => {
		if (!pageToken) return;
		setIsLoading(true);
		try {
			const page = await fetchPage(pageToken);
			setImageFiles((current) => [...current, ...page.files]);
			setPageToken(page.nextPageToken);
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	}, [fetchPage, pageToken]);

	const handleImageDelete = useCallback(async (name: string) => {
		try {
			if (!name) return;

			const res = await fetch("/api/storage", {
				method: "DELETE",
				credentials: "include",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ name }),
			});
			const data = await res.json();
			if (!res.ok) {
				console.log("delete failure: ", data);
				return;
			}

			setImageFiles((current) => current.filter((file) => file?.name !== name));
		} catch (error) {
			console.log(error);
		}
	}, []);

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref="/portfolio"
				currentHref="/portfolio/dashboard/storage"
				links={[
					{ href: "/portfolio", label: "Portfolio" },
					{ href: "/portfolio/dashboard", label: "Dashboard" },
					{ href: "/portfolio/dashboard/storage", label: "Storage" },
				]}
			/>

			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Dashboard
					</p>
					<div className="flex flex-col gap-6 py-4 md:flex-row md:items-end md:justify-between">
						<div>
							<h2 className="text-zinc-100">Storage</h2>
							<p className="mt-3 text-zinc-400">Images uploaded for projects.</p>
						</div>
						<button
							type="button"
							disabled={isLoading}
							onClick={refresh}
							className={`${textButtonClass} text-[#8b7cff]`}
						>
							{isLoading ? "Loading" : "Refresh"}
						</button>
					</div>

					{imageFiles.length > 0 ? (
						<ul className="project-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
							{imageFiles.map((file) => (
								<li key={file.name}>
									<div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
										{isRenderableImageSrc(file.url) ? (
											<Image
												src={file.url}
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
										<h3 className="truncate text-base font-medium tracking-normal text-zinc-100">
											{file.name}
										</h3>
										<button
											type="button"
											onClick={() => handleImageDelete(file.name)}
											className={`${textButtonClass} shrink-0 text-xs text-zinc-500 hover:text-zinc-100`}
										>
											Delete
										</button>
									</div>
								</li>
							))}
						</ul>
					) : (
						<p className="mt-12 text-zinc-400">No images yet.</p>
					)}
					{pageToken ? (
						<button
							type="button"
							disabled={isLoading}
							onClick={loadMore}
							className={`${textButtonClass} mt-12 text-[#8b7cff]`}
						>
							{isLoading ? "Loading" : "Load more"}
						</button>
					) : null}
				</div>
			</main>
		</div>
	);
};

export default StorageClient;
