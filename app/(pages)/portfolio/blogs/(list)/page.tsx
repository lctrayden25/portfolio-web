import BlogFrame from "@/components/blogs/BlogFrame";
import PostList from "@/components/blogs/PostList";
import { hasSession } from "@/lib/backend/helper";
import { getPosts } from "@/lib/backend/query/postQuery";
import type { Metadata } from "next";

const title = "Writing";
const description =
	"Articles and notes from Rayden Li on Next.js, TypeScript, React, and building software.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/portfolio/blogs" },
	openGraph: {
		title,
		description,
		url: "/portfolio/blogs",
		type: "website",
	},
	twitter: {
		title,
		description,
	},
};

export default async function Page() {
	const loggedIn = await hasSession();
	const posts = await getPosts(loggedIn);
	return (
		<BlogFrame>
			<PostList posts={posts} loggedIn={loggedIn} />
		</BlogFrame>
	);
}
