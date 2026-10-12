import PostEditor from "@/components/blogs/PostEditor";
import { listTagNames } from "@/lib/backend/query/tagQuery";

export default async function NewPostPage() {
	const tagOptions = await listTagNames();
	return <PostEditor tagOptions={tagOptions} />;
}
