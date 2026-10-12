import DeletePostButton from "@/components/blogs/DeletePostButton";
import Link from "next/link";
import { PostSummary } from "@/lib/backend/query/postQuery";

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

const editClass = "text-xs uppercase tracking-[0.18em] text-[#8b7cff]";

export default function PostList({
	posts,
	loggedIn = false,
}: {
	posts: PostSummary[];
	loggedIn?: boolean;
}) {
	return (
		<div className="mx-auto max-w-[1120px]">
			<div className="flex items-end justify-between gap-6">
				<div>
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">Writing</p>
					<h2 className="py-4 text-zinc-100">Blogs</h2>
				</div>
				{loggedIn ? (
					<Link href="/portfolio/blogs/edit" className={editClass}>
						New
					</Link>
				) : null}
			</div>
			{posts.length === 0 ? (
				<p className="text-zinc-400">No posts yet.</p>
			) : (
				<ul className="mt-8 divide-y divide-zinc-800">
					{posts.map((post) => {
						const date = postDate(post.createdAt);
						return (
							<li key={post.slug} className="py-8">
								{date ? (
									<time
										dateTime={post.createdAt}
										className="text-xs uppercase tracking-[0.18em] text-zinc-500"
									>
										{date}
									</time>
								) : null}
								<div className="mt-3 flex items-baseline justify-between gap-6">
									<Link href={`/portfolio/blogs/${post.slug}`}>
										<h3 className="text-2xl text-zinc-100">{post.title}</h3>
									</Link>
									{loggedIn ? (
										<div className="flex shrink-0 items-center gap-5">
											<Link
												href={`/portfolio/blogs/edit/${post.slug}`}
												className={editClass}
											>
												Edit
											</Link>
											<DeletePostButton slug={post.slug} />
										</div>
									) : null}
								</div>
								{post.excerpt ? (
									<p className="mt-3 max-w-xl text-zinc-400">{post.excerpt}</p>
								) : null}
								{post.tags.length > 0 ? (
									<p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#8b7cff]">
										{post.tags.join(" · ")}
									</p>
								) : null}
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
}
