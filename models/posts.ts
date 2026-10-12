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
		},
		categories: {
			type: [String],
			required: false,
		},
		status: {
			type: String,
			enum: [PostStatus.DRAFT, PostStatus.PUBLISHED],
			default: PostStatus.DRAFT,
		}
	},
	{ timestamps: true, versionKey: false }
);

const Posts =
	mongoose.models.Posts<PostsType> ||
	mongoose.model<PostsType>("Posts", postsSchema);

export default Posts;
