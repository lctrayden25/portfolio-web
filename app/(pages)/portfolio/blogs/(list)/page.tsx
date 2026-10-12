import BlogFrame from "@/components/blogs/BlogFrame";
import PostList from "@/components/blogs/PostList";
import { hasSession } from "@/lib/backend/helper";
import { getPosts } from "@/lib/backend/query/postQuery";

export default async function Page() {
	const loggedIn = await hasSession();
	const posts = await getPosts(loggedIn);
	return (
		<BlogFrame>
			<PostList posts={posts} loggedIn={loggedIn} />
		</BlogFrame>
	);
}
