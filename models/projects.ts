import { ProjectStatus } from "@/utils/constant";
import mongoose, { Mongoose } from "mongoose";
import { DocumentResult } from "./base";
const { Schema } = mongoose as Mongoose;

interface ProjectsType extends DocumentResult<ProjectsType> { }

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
			type: [String],
			default: [],
		},
		status: {
			type: String,
			required: true,
			default: ProjectStatus.Draft,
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
	mongoose.models.Projects<ProjectsType> || mongoose.model<ProjectsType>("Projects", projectsSchema);

export default Projects;
