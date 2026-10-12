"use client";

import { deletePost } from "@/lib/backend/mutation/postActions";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

const buttonClass =
	"rounded-none bg-transparent bg-none p-0 text-xs uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

export default function DeletePostButton({
	slug,
	editHref,
}: {
	slug: string;
	editHref?: string;
}) {
	const router = useRouter();
	const [confirming, setConfirming] = useState(false);
	const [pending, setPending] = useState(false);
	const [error, setError] = useState("");

	async function onDelete() {
		setPending(true);
		setError("");
		const result = await deletePost(slug);
		if (result.error) {
			setError(result.error);
			setPending(false);
			return;
		}
		router.push("/portfolio/blogs");
		router.refresh();
	}

	if (!confirming) {
		return (
			<div className="flex shrink-0 items-center gap-5">
				{editHref ? (
					<Link
						href={editHref}
						className="text-xs uppercase tracking-[0.18em] text-[#8b7cff]"
					>
						Edit
					</Link>
				) : null}
				<button
					type="button"
					className={`${buttonClass} text-red-400 hover:text-red-100`}
					onClick={() => setConfirming(true)}
				>
					Delete
				</button>
			</div>
		);
	}

	return (
		<div>
			<p className="text-xs text-zinc-400">Delete this post?</p>
			<div className="mt-2 flex items-center gap-5">
				<button
					type="button"
					className={`${buttonClass} text-zinc-400 hover:text-zinc-100`}
					onClick={() => setConfirming(false)}
					disabled={pending}
				>
					Cancel
				</button>
				<button
					type="button"
					className={`${buttonClass} text-red-400 hover:text-red-100`}
					onClick={onDelete}
					disabled={pending}
				>
					{pending ? "Deleting" : "Confirm delete"}
				</button>
			</div>
			{error ? <p className="mt-2 text-xs text-zinc-400">{error}</p> : null}
		</div>
	);
}
