import { revalidateTag, unstable_cache } from "next/cache";
import dbConnect from "@/lib/backend/dbConnect";
import { isPostStatus, PostStatus } from "@/lib/backend/type/enum";
import Posts from "@/models/posts";
import { stamp, text } from "../helper";

export type PostSummary = {
	slug: string;
	title: string;
	excerpt: string;
	tags: string[];
	status: PostStatus;
	createdAt: string;
};

export type PostArticle = PostSummary & {
	content: string;
};

const POST_TAG = "posts";

export function slugify(title: string) {
	const slug = title
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
	return slug || "post";
}

function tagsOf(value: unknown) {
	if (!Array.isArray(value)) return [];
	return value.filter(
		(item): item is string => typeof item === "string" && item.trim() !== ""
	);
}

function statusOf(value: unknown): PostStatus {
	return isPostStatus(value) ? value : PostStatus.PUBLISHED;
}

function excerptOf(content: string) {
	const paragraph = content
		.split(/\n\s*\n/)
		.map((block) => block.trim())
		.find((block) => block.length > 0 && !block.startsWith("#"));
	const plain = (paragraph ?? content)
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/[`*_>#\[\]]/g, "")
		.replace(/\s+/g, " ")
		.trim();
	if (plain.length <= 160) return plain;
	return `${plain.slice(0, 157).trimEnd()}...`;
}

async function readPosts(): Promise<PostArticle[]> {
	await dbConnect();
	const docs = await Posts.find()
		.select("title content tags slug status createdAt")
		.sort({ createdAt: -1 })
		.lean();

	const seen = new Map<string, number>();
	return docs.map((doc) => {
		const title = text(doc.title);
		const content = text(doc.content);
		const base = text(doc.slug) || slugify(title);
		const count = seen.get(base) ?? 0;
		seen.set(base, count + 1);
		const slug = count === 0 ? base : `${base}-${String(doc._id).slice(-6)}`;
		return {
			slug,
			title,
			content,
			excerpt: excerptOf(content),
			tags: tagsOf(doc.tags),
			status: statusOf(doc.status),
			createdAt: stamp(doc.createdAt),
		};
	});
}

const readCachedPosts = unstable_cache(readPosts, ["posts"], {
	tags: [POST_TAG],
});

async function posts() {
	try {
		return await readCachedPosts();
	} catch (error) {
		console.log(error);
		return [];
	}
}

export async function getPosts(includeUnpublished = false): Promise<PostSummary[]> {
	const list = await posts();
	return list
		.filter((post) => includeUnpublished || post.status === PostStatus.PUBLISHED)
		.map(({ slug, title, excerpt, tags, status, createdAt }) => ({
			slug,
			title,
			excerpt,
			tags,
			status,
			createdAt,
		}));
}

export async function getPost(slug: string, includeUnpublished = false): Promise<PostArticle | null> {
	const list = await posts();
	const post = list.find((item) => item.slug === slug) ?? null;
	if (!post || (!includeUnpublished && post.status !== PostStatus.PUBLISHED)) return null;
	return post;
}

export async function refreshPosts() {
	await revalidateTag(POST_TAG, { expire: 0 });
}
