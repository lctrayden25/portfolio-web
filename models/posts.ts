import { PostStatus } from "@/lib/backend/type/enum";
import mongoose, { Mongoose } from "mongoose";
import { DocumentResult } from "./base";
const { Schema } = mongoose as Mongoose;

export { PostStatus };

interface PostsType extends DocumentResult<PostsType> {
	title: string;
	content: string;
	author: string;
	slug?: string;
	tags?: string[];
	categories?: string[];
	status: PostStatus;
	publishedAt?: Date;
	unpublishedAt?: Date;
}

const postsSchema = new Schema(
	{
		title: {
			type: String,
			required: true,
		},
		content: {
			type: String,
			required: true,
		},
		author: {
			type: String,
			required: true,
		},
		slug: {
			type: String,
			required: false,
		},
		tags: {
			type: [String],
			required: false,
			index: true
		},
		categories: {
			type: [String],
			required: false,
			index: true
		},
		status: {
			type: String,
			enum: [PostStatus.DRAFT, PostStatus.PUBLISHED, PostStatus.PRIVATE],
			default: PostStatus.DRAFT,
			index: true
		},
		publishedAt: {
			type: Date,
			required: false,
			default: null,
			index: true
		},
		unpublishedAt: {
			type: Date,
			required: false,
			default: null,
			index: true
		}
	},
	{ timestamps: true, versionKey: false }
);

postsSchema.index({ status: 1, createdAt: -1 });
postsSchema.index({ slug: 1 }, { unique: true, sparse: true });

const Posts =
	mongoose.models.Posts<PostsType> ||
	mongoose.model<PostsType>("Posts", postsSchema);

export default Posts;
