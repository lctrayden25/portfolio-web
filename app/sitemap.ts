import { getPosts } from "@/lib/backend/query/postQuery";
import { absoluteUrl } from "@/lib/frontend/helper/site";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const posts = await getPosts(false);
	const lastPost = posts[0]?.createdAt;

	return [
		{
			url: absoluteUrl("/portfolio"),
			lastModified: lastPost ? new Date(lastPost) : new Date(),
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: absoluteUrl("/portfolio/blogs"),
			lastModified: lastPost ? new Date(lastPost) : new Date(),
			changeFrequency: "weekly",
			priority: 0.8,
		},
		...posts.map((post) => ({
			url: absoluteUrl(`/portfolio/blogs/${post.slug}`),
			lastModified: post.createdAt ? new Date(post.createdAt) : new Date(),
			changeFrequency: "monthly" as const,
			priority: 0.6,
		})),
	];
}
