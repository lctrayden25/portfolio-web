"use client";

import DeleteConfirmButton from "@/components/DeleteConfirmButton";
import { isRenderableImageSrc } from "@/lib/frontend/helper/publicProject";
import { StorageFile } from "@/lib/frontend/helper/settingsSections";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const Storage = ({
	initialFiles,
	initialPageToken,
	serverPrefetched = true,
}: {
	initialFiles: StorageFile[];
	initialPageToken: string | null;
	serverPrefetched?: boolean;
}) => {
	const [isLoading, setIsLoading] = useState(!serverPrefetched);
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

	// Client-load when the server skipped Firebase prefetch. Avoid calling
	// refresh() here — it setStates synchronously before the first await.
	useEffect(() => {
		if (serverPrefetched) return;

		let cancelled = false;
		(async () => {
			try {
				const page = await fetchPage();
				if (cancelled) return;
				setImageFiles(page.files);
				setPageToken(page.nextPageToken);
			} catch (error) {
				console.log(error);
			} finally {
				if (!cancelled) setIsLoading(false);
			}
		})();

		return () => {
			cancelled = true;
		};
	}, [serverPrefetched, fetchPage]);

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
			if (!name) return { error: "Image name is required" };

			const res = await fetch("/api/storage", {
				method: "DELETE",
				credentials: "include",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ name }),
			});
			const data = await res.json();
			if (!res.ok) {
				console.log("delete failure: ", data);
				return { error: "Could not delete image" };
			}

			setImageFiles((current) => current.filter((file) => file?.name !== name));
		} catch (error) {
			console.log(error);
			return { error: "Could not delete image" };
		}
	}, []);

	return (
		<section className="min-w-0 flex-1">
			<div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<h3 className="text-xl font-medium tracking-normal text-zinc-100">
						Storage
					</h3>
					<p className="mt-3 text-zinc-400">Images uploaded for projects.</p>
				</div>
				<button
					type="button"
					disabled={isLoading}
					onClick={refresh}
					className={`${textButtonClass} self-start text-[#8b7cff]`}
				>
					{isLoading ? "Loading" : "Refresh"}
				</button>
			</div>

			{imageFiles.length > 0 ? (
				<ul className="project-grid mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
					{imageFiles.map((file) => (
						<li key={file.name}>
							<div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
								{isRenderableImageSrc(file.url) ? (
									<Image
										src={file.url}
										alt=""
										width={560}
										height={350}
										sizes="(min-width: 1280px) 28vw, (min-width: 640px) 40vw, 100vw"
										className="h-full w-full object-cover grayscale brightness-[0.6]"
									/>
								) : null}
								<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(139,124,255,0.45),rgba(0,0,0,0.22)_42%,rgba(0,0,0,0.5))]" />
							</div>
							<div className="mt-4 flex items-baseline justify-between gap-4">
								<h3 className="truncate text-base font-medium tracking-normal text-zinc-100">
									{file.name}
								</h3>
								<DeleteConfirmButton
									className="shrink-0"
									message="Delete this image?"
									disabled={isLoading}
									onConfirm={() => handleImageDelete(file.name)}
								/>
							</div>
						</li>
					))}
				</ul>
			) : (
				<p className="mt-10 border-t border-zinc-800 py-6 text-zinc-400">
					{isLoading ? "Loading images…" : "No images yet."}
				</p>
			)}
			{pageToken ? (
				<button
					type="button"
					disabled={isLoading}
					onClick={loadMore}
					className={`${textButtonClass} mt-10 text-[#8b7cff]`}
				>
					{isLoading ? "Loading" : "Load more"}
				</button>
			) : null}
		</section>
	);
};

export default Storage;
