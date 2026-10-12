import MarkdownBody from "@/components/blogs/MarkdownBody";
import { PostArticle as Post } from "@/lib/backend/query/postQuery";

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
		<article className="mx-auto max-w-[42rem]">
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
			<div className="mt-10">
				<MarkdownBody content={post.content} />
			</div>
		</article>
	);
}
