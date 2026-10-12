import { notFound } from "next/navigation";
import BlogFrame from "@/components/portfolio/BlogFrame";
import PostArticle from "@/components/portfolio/PostArticle";
import { getPost } from "@/lib/backend/postQuery";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const post = await getPost(slug);
	if (!post) notFound();
	return { title: post.title };
}

export default async function PostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const post = await getPost(slug);
	if (!post) notFound();

	return (
		<BlogFrame>
			<PostArticle post={post} />
		</BlogFrame>
	);
}
