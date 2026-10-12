import BlogFrame from "@/components/portfolio/BlogFrame";
import PostList from "@/components/portfolio/PostList";
import { hasSession } from "@/lib/backend/helper";
import { getPosts } from "@/lib/backend/postQuery";

export default async function Page() {
	const [posts, loggedIn] = await Promise.all([getPosts(), hasSession()]);
	return (
		<BlogFrame>
			<PostList posts={posts} loggedIn={loggedIn} />
		</BlogFrame>
	);
}
