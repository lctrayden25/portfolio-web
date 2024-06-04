import mongoose, { Mongoose } from "mongoose";
const { Schema } = mongoose as Mongoose;

const projectsSchema = new Schema(
	{
		name: {
			type: String,
			required: true,
		},
		imageSrc: {
			type: String,
		},
		tags: {
			type: String,
		},
		status: {
			type: String,
			required: true,
		},
		descriptions: {
			type: String,
		},
		developedAt: {
			type: Date,
		},
		developedIn: {
			type: String,
		},
		projectUrl: {
			type: String,
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const Projects =
	mongoose.models.Projects || mongoose.model("Projects", projectsSchema);

export default Projects;
