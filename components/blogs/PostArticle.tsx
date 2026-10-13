import MarkdownBody from "@/components/blogs/MarkdownBody";
import { blogsLink } from "@/lib/frontend/helper/navbarLinks";
import { PostArticle as Post } from "@/lib/backend/query/postQuery";
import Link from "next/link";
import { AiOutlineArrowLeft } from "react-icons/ai";

function postDate(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";
	return new Intl.DateTimeFormat("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(date);
}

export default function PostArticle({ post }: { post: Post }) {
	const date = postDate(post.createdAt);
	return (
		<article className="mx-auto min-w-0 max-w-[50rem] overflow-x-clip">
			<Link
				href={blogsLink.href}
				className="sticky top-20 z-10 mb-8 flex w-full items-center gap-2 bg-[#07080d] py-3 text-sm uppercase tracking-[0.18em] text-zinc-400 hover:text-zinc-100"
				scroll={false}
			>
				<AiOutlineArrowLeft size={16} aria-hidden />
				Back
			</Link>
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
