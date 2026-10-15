import DeletePostButton from "@/components/blogs/DeletePostButton";
import BackButton from "@/components/layout/BackButton";
import Link from "next/link";
import { PostStatus } from "@/lib/backend/type/enum";
import { PostSummary } from "@/lib/backend/query/postQuery";
import { portfolioLink } from "@/lib/frontend/helper/navbarLinks";
import { AiOutlinePlus } from "react-icons/ai";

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

const newPostClass =
	"inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd]";

export default function PostList({
	posts,
	loggedIn = false,
}: {
	posts: PostSummary[];
	loggedIn?: boolean;
}) {
	return (
		<div className="mx-auto max-w-[1120px]">
			<BackButton href={portfolioLink.href} />
			<div>
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">Writing</p>
				<div className="flex items-center justify-between gap-6 py-4">
					<h2 className="text-zinc-100">Blogs</h2>
					{loggedIn ? (
						<Link href="/portfolio/blogs/edit" className={newPostClass}>
							<AiOutlinePlus size={14} aria-hidden />
							New
						</Link>
					) : null}
				</div>
			</div>
			{posts.length === 0 ? (
				<p className="text-zinc-400">No posts yet.</p>
			) : (
				<ul className="mt-8 divide-y divide-zinc-800">
					{posts.map((post) => {
						const date = post.publishedAt ? postDate(post.publishedAt) : postDate(post.createdAt);
						return (
							<li key={post.slug} className="py-8">
								<div className="flex items-start justify-between gap-x-8 gap-y-3">
									<div className="flex items-center gap-4">
										{date ? (
											<time
												dateTime={post.createdAt}
												className="text-xs uppercase tracking-[0.18em] text-zinc-500"
											>
												{date}
											</time>
										) : null}
										{loggedIn && post.status === PostStatus.DRAFT ? (
											<span className="text-xs uppercase tracking-[0.18em] text-zinc-500">
												Draft
											</span>
										) : null}
										{loggedIn && post.status === PostStatus.PRIVATE ? (
											<span className="text-xs uppercase tracking-[0.18em] text-zinc-500">
												Private
											</span>
										) : null}
									</div>
									{loggedIn ? (
										<DeletePostButton
											slug={post.slug}
											editHref={`/portfolio/blogs/edit/${post.slug}`}
										/>
									) : null}
								</div>
								<Link
									href={`/portfolio/blogs/${post.slug}`}
									className="group mt-3 block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-2 focus-visible:translate-x-2 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
								>
									<h3 className="text-2xl text-zinc-100 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#8b7cff] group-focus-visible:text-[#8b7cff] motion-reduce:transition-none">
										{post.title}
									</h3>
									{post.excerpt ? (
										<p className="mt-3 max-w-xl text-zinc-400 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-zinc-200 group-focus-visible:text-zinc-200 motion-reduce:transition-none">
											{post.excerpt}
										</p>
									) : null}
									{post.tags.length > 0 ? (
										<p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#8b7cff]">
											{post.tags.join(" · ")}
										</p>
									) : null}
								</Link>
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
}
