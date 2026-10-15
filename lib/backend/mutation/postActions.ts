"use server";

import { sessionAdminId, text } from "@/lib/backend/helper";
import { refreshPosts, slugify } from "@/lib/backend/query/postQuery";
import { listTagNames } from "@/lib/backend/query/tagQuery";
import Admins from "@/models/admins";
import { isPostStatus, PostStatus } from "@/lib/backend/type/enum";
import Posts from "@/models/posts";
import dbConnect from "../dbConnect";

const TITLE_LIMIT = 140;
const CONTENT_LIMIT = 50000;
const TAG_LIMIT = 40;
const TAG_COUNT = 8;

export type PostDraft = {
	slug?: string;
	title: string;
	content: string;
	tags: string[];
	status: PostStatus;
};

function chosenStatus(value: PostStatus) {
	return isPostStatus(value) ? value : null;
}

function chosenTags(value: string[]) {
	const tags: string[] = [];
	for (const tag of value) {
		const name = tag.trim();
		if (!name || tags.includes(name)) continue;
		tags.push(name);
		if (tags.length === TAG_COUNT) break;
	}
	return tags;
}

function storedSlug(doc: unknown) {
	const record =
		doc && typeof doc === "object"
			? (doc as { slug?: unknown; title?: unknown })
			: {};
	return text(record.slug) || slugify(text(record.title));
}

export async function savePost(draft: PostDraft) {
	const adminId = await sessionAdminId();
	if (!adminId) return { error: "Sign in to save a post." };

	const title = draft.title.trim();
	const content = draft.content.trim();
	const tags = chosenTags(draft.tags);
	const status = chosenStatus(draft.status);

	if (!title || title.length > TITLE_LIMIT) {
		return { error: "Title is required and must be 140 characters or fewer." };
	}
	if (!content || content.length > CONTENT_LIMIT) {
		return { error: "Content is required and must be 50,000 characters or fewer." };
	}
	if (tags.some((tag) => tag.length > TAG_LIMIT)) {
		return { error: "Each tag must be 40 characters or fewer." };
	}
	if (!status) return { error: "Choose draft or published." };

	try {
		await dbConnect();
		const docs = await Posts.find().select("_id title slug tags author publishedAt unpublishedAt").lean();
		const current = draft.slug
			? docs.find((doc) => storedSlug(doc) === draft.slug)
			: undefined;

		if (draft.slug && !current) return { error: "That post was not found." };

		const allowed = new Set(await listTagNames());
		if (current && Array.isArray(current.tags)) {
			for (const tag of current.tags) {
				const name = text(tag);
				if (name) allowed.add(name);
			}
		}
		if (tags.some((tag) => !allowed.has(tag))) {
			return { error: "Choose tags from the list." };
		}

		if (current) {
			await Posts.updateOne(
				{ _id: current._id },
				{
					title,
					content,
					tags,
					status,
					slug: storedSlug(current),
					publishedAt: status === PostStatus.PUBLISHED ? new Date() : current.publishedAt,
					unpublishedAt: status === PostStatus.DRAFT ? new Date() : current.unpublishedAt,
				}
			);
			await refreshPosts();
			return { slug: storedSlug(current) };
		}

		const taken = new Set(docs.map((doc) => storedSlug(doc)));
		let slug = slugify(title);
		let suffix = 2;
		while (taken.has(slug)) {
			slug = `${slugify(title)}-${suffix}`;
			suffix += 1;
		}

		const admin = await Admins.findById(adminId).select("email").lean();
		const author =
			admin && !Array.isArray(admin) ? text(admin.email) : "";
		if (!author) return { error: "Sign in to save a post." };

		await Posts.create({
			title,
			content,
			tags,
			status,
			slug,
			author,
			publishedAt: status === PostStatus.PUBLISHED ? new Date() : null,
			unpublishedAt: status === PostStatus.DRAFT ? new Date() : null
		});
		await refreshPosts();
		return { slug };
	} catch (error) {
		console.log(error);
		return { error: "Could not save the post." };
	}
}

export async function deletePost(slug: string) {
	const adminId = await sessionAdminId();
	if (!adminId) return { error: "Sign in to delete a post." };

	const target = slug.trim();
	if (!target) return { error: "That post was not found." };

	try {
		await dbConnect();
		const docs = await Posts.find().select("_id title slug").lean();
		const current = docs.find((doc) => storedSlug(doc) === target);
		if (!current) return { error: "That post was not found." };

		await Posts.deleteOne({ _id: current._id });
		await refreshPosts();
		return {};
	} catch (error) {
		console.log(error);
		return { error: "Could not delete the post." };
	}
}
