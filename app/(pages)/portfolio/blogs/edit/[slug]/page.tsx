import { notFound } from "next/navigation";
import PostEditor from "@/components/blogs/PostEditor";
import { getPost } from "@/lib/backend/query/postQuery";
import { listTagNames } from "@/lib/backend/query/tagQuery";

export default async function EditPostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const post = await getPost(slug, true);
	if (!post) notFound();

	const tagOptions = await listTagNames();
	for (const tag of post.tags) {
		if (!tagOptions.includes(tag)) tagOptions.push(tag);
	}
	tagOptions.sort();

	return (
		<PostEditor
			tagOptions={tagOptions}
			post={{
				slug: post.slug,
				title: post.title,
				content: post.content,
				tags: post.tags,
				status: post.status,
			}}
		/>
	);
}
