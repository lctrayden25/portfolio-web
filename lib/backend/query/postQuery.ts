import { revalidateTag, unstable_cache } from "next/cache";
import { cache } from "react";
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
	publishedAt: string | null;
	unpublishedAt: string | null;
};

export type PostArticle = PostSummary & {
	content: string;
};

const POST_TAG = "posts";
const POST_SELECT = "title content tags slug status createdAt publishedAt unpublishedAt";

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

function statusQuery(includeUnpublished: boolean) {
	return includeUnpublished ? {} : { status: PostStatus.PUBLISHED };
}

function articleOf(
	doc: {
		_id?: unknown;
		title?: unknown;
		content?: unknown;
		tags?: unknown;
		slug?: unknown;
		status?: unknown;
		createdAt?: unknown;
		publishedAt?: unknown;
		unpublishedAt?: unknown;
	},
	slug: string
): PostArticle {
	const content = text(doc.content);
	return {
		slug,
		title: text(doc.title),
		content,
		excerpt: excerptOf(content),
		tags: tagsOf(doc.tags),
		status: statusOf(doc.status),
		createdAt: stamp(doc.createdAt),
		publishedAt: stamp(doc.publishedAt),
		unpublishedAt: stamp(doc.unpublishedAt),
	};
}

function articlesFromDocs(
	docs: {
		_id?: unknown;
		title?: unknown;
		content?: unknown;
		tags?: unknown;
		slug?: unknown;
		status?: unknown;
		createdAt?: unknown;
		publishedAt?: unknown;
		unpublishedAt?: unknown;
	}[]
): PostArticle[] {
	const seen = new Map<string, number>();
	return docs.map((doc) => {
		const stored = text(doc.slug);
		if (stored) return articleOf(doc, stored);

		const base = slugify(text(doc.title));
		const count = seen.get(base) ?? 0;
		seen.set(base, count + 1);
		const slug = count === 0 ? base : `${base}-${String(doc._id).slice(-6)}`;
		return articleOf(doc, slug);
	});
}

async function readPosts(includeUnpublished: boolean): Promise<PostArticle[]> {
	await dbConnect();
	const docs = await Posts.find(statusQuery(includeUnpublished))
		.select(POST_SELECT)
		.sort({ publishedAt: -1, createdAt: -1 })
		.lean();
	return articlesFromDocs(docs);
}

const readCachedPublishedPosts = unstable_cache(
	() => readPosts(false),
	["posts-published"],
	{ tags: [POST_TAG] }
);

const readCachedAllPosts = unstable_cache(() => readPosts(true), ["posts-all"], {
	tags: [POST_TAG],
});

async function posts(includeUnpublished: boolean) {
	try {
		return includeUnpublished
			? await readCachedAllPosts()
			: await readCachedPublishedPosts();
	} catch (error) {
		console.log(error);
		return [];
	}
}

async function readPostBySlug(
	slug: string,
	includeUnpublished: boolean
): Promise<PostArticle | null> {
	await dbConnect();
	const doc = await Posts.findOne({ slug, ...statusQuery(includeUnpublished) })
		.select(POST_SELECT)
		.lean();
	if (doc && !Array.isArray(doc)) {
		return articleOf(doc, text(doc.slug) || slug);
	}

	// Compat for posts that never stored a slug and used a derived URL.
	const list = await posts(includeUnpublished);
	return list.find((item) => item.slug === slug) ?? null;
}

function cachedPostBySlug(slug: string, includeUnpublished: boolean) {
	const scope = includeUnpublished ? "all" : "published";
	return unstable_cache(
		() => readPostBySlug(slug, includeUnpublished),
		["post-by-slug", slug, scope],
		{ tags: [POST_TAG] }
	)();
}

export async function getPosts(includeUnpublished = false): Promise<PostSummary[]> {
	const list = await posts(includeUnpublished);
	return list.map(({ slug, title, excerpt, tags, status, createdAt, publishedAt, unpublishedAt }) => ({
		slug,
		title,
		excerpt,
		tags,
		status,
		createdAt,
		publishedAt,
		unpublishedAt,
	}));
}

export const getPost = cache(async (
	slug: string,
	includeUnpublished = false
): Promise<PostArticle | null> => {
	try {
		return await cachedPostBySlug(slug, includeUnpublished);
	} catch (error) {
		console.log(error);
		return null;
	}
});

export async function refreshPosts() {
	await revalidateTag(POST_TAG, { expire: 0 });
}
