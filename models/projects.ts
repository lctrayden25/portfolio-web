import { ProjectStatus } from "@/utils/constant";
import mongoose, { Mongoose } from "mongoose";
import { DocumentResult } from "./base";
const { Schema } = mongoose as Mongoose;

interface ProjectsType extends DocumentResult<ProjectsType> {
	name: string;
	imageSrc: string;
	tags: string[];
	status: ProjectStatus;
	descriptions: string;
	developedAt: Date;
	developedIn: string;
	projectUrl: string;
	adminId: mongoose.Types.ObjectId;
}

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
		adminId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Admins",
			required: true,
		}
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const Projects =
	mongoose.models.Projects<ProjectsType> || mongoose.model<ProjectsType>("Projects", projectsSchema);

export default Projects;
