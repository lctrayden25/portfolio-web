import MarkdownBody from "@/components/blogs/MarkdownBody";
import BackButton from "@/components/layout/BackButton";
import { blogsLink } from "@/lib/frontend/helper/navbarLinks";
import { PostArticle as Post } from "@/lib/backend/query/postQuery";
import { postDate } from "@/lib/shared";
import Link from "next/link";

export default function PostArticle({
	post,
	loggedIn = false,
}: {
	post: Post;
	loggedIn?: boolean;
}) {
	const date = post.publishedAt ? postDate(post.publishedAt) : postDate(post.createdAt);
	return (
		<article className="mx-auto min-w-0 max-w-[50rem] overflow-x-clip">
			<BackButton
				href={blogsLink.href}
				action={
					loggedIn ? (
						<Link
							href={`/portfolio/blogs/edit/${post.slug}`}
							className="text-sm uppercase tracking-[0.18em] text-[#8b7cff] hover:text-[#c4b5fd]"
						>
							Edit
						</Link>
					) : null
				}
			/>
			{date ? (
				<time
					dateTime={post.createdAt}
					className="text-xs uppercase tracking-[0.18em] text-zinc-500"
				>
					{date}
				</time>
			) : null}
			<h1 className="py-4 text-zinc-100">{post.title}</h1>
			{post.tags.length > 0 ? (
				<p className="text-xs uppercase tracking-[0.18em] text-[#8b7cff]">
					{post.tags.join(" · ")}
				</p>
			) : null}
			<div className="mt-10 min-w-0">
				<MarkdownBody content={post.content} />
			</div>
		</article>
	);
}
