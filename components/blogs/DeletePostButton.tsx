"use client";

import DeleteConfirmButton from "@/components/DeleteConfirmButton";
import { deletePost } from "@/lib/backend/mutation/postActions";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DeletePostButton({
	slug,
	editHref,
}: {
	slug: string;
	editHref?: string;
}) {
	const router = useRouter();

	return (
		<DeleteConfirmButton
			message="Delete this post?"
			className="shrink-0"
			idleActions={
				editHref ? (
					<Link
						href={editHref}
						className="text-xs uppercase tracking-[0.18em] text-[#8b7cff]"
					>
						Edit
					</Link>
				) : null
			}
			onConfirm={async () => {
				const result = await deletePost(slug);
				if (result.error) return { error: result.error };
				router.push("/portfolio/blogs");
				router.refresh();
			}}
		/>
	);
}
