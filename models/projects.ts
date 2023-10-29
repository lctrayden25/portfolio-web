import mongoose, { Mongoose } from "mongoose";
const { Schema } = mongoose as Mongoose;

const projects = new Schema(
	{
		title: {
			type: String,
			required: true,
		},
		imageSrc: {
			type: String,
		},
		tags: {
			type: [String],
		},
		descriptions: {
			type: [String],
		},
	},
	{
		timestamps: true,
	}
);

const Projects = mongoose.model("Projects", projects);

export default Projects;
