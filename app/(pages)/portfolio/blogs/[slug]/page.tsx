import { notFound } from "next/navigation";
import BlogFrame from "@/components/blogs/BlogFrame";
import PostArticle from "@/components/blogs/PostArticle";
import { hasSession } from "@/lib/backend/helper";
import { getPost } from "@/lib/backend/query/postQuery";
import { PostStatus } from "@/lib/backend/type/enum";
import type { Metadata } from "next";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const post = await getPost(slug, await hasSession());
	if (!post) notFound();

	const title = post.title;
	const description =
		post.excerpt || `Article by Rayden Li: ${post.title}`;
	const path = `/portfolio/blogs/${post.slug}`;
	const published = post.status === PostStatus.PUBLISHED;

	return {
		title,
		description,
		alternates: { canonical: path },
		robots: published
			? { index: true, follow: true }
			: { index: false, follow: false },
		openGraph: {
			title,
			description,
			url: path,
			type: "article",
			publishedTime: post.createdAt || undefined,
			tags: post.tags,
		},
		twitter: {
			title,
			description,
		},
	};
}

export default async function PostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const loggedIn = await hasSession();
	const post = await getPost(slug, loggedIn);
	if (!post) notFound();

	return (
		<BlogFrame>
			<PostArticle post={post} loggedIn={loggedIn} />
		</BlogFrame>
	);
}
