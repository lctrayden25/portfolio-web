import mongoose, { Mongoose } from "mongoose";
const { Schema } = mongoose as Mongoose;

const projectsSchema = new Schema(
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
		versionKey: false
	}
);

const Projects = mongoose.models.Projects || mongoose.model("Projects", projectsSchema);

export default Projects;
