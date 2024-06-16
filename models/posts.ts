import mongoose, { Mongoose } from "mongoose";
const { Schema } = mongoose as Mongoose;

interface documentResult<T> {
	_doc: T;
}

interface PostsType extends documentResult<PostsType> {}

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
