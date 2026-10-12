import mongoose, { Mongoose } from "mongoose";
import { DocumentResult } from "./base";
const { Schema } = mongoose as Mongoose;

interface PostsType extends DocumentResult<PostsType> { }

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
	},
	{ timestamps: true, versionKey: false }
);

const Posts =
	mongoose.models.Posts<PostsType> ||
	mongoose.model<PostsType>("Posts", postsSchema);

export default Posts;
