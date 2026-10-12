import PostEditor from "@/components/portfolio/PostEditor";
import { listTagNames } from "@/lib/backend/tagQuery";

export default async function NewPostPage() {
	const tagOptions = await listTagNames();
	return <PostEditor tagOptions={tagOptions} />;
}
