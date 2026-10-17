import mongoose, { Mongoose } from "mongoose";
import { DocumentResult } from "./base";
const { Schema } = mongoose as Mongoose;


interface AdminsType extends DocumentResult<AdminsType> {
	_id: any;
	email: string;
	password: string;
	heading?: string;
	subheading?: string;
	description?: string;
	contacts?: {
		github?: {
			link: string;
			slug?: string;
		};
		linkedin?: {
			link: string;
			slug?: string;
		};
		contactEmail?: {
			link: string;
			slug?: string;
		} | null;
		image?: string;
	},
	skills?: string[]
}

const adminsSchema = new Schema(
	{
		email: {
			type: String,
			required: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
		},
		jobTitle: {
			type: String,
			required: false,
		},
		heading: {
			type: String,
			required: false,
		},
		subheading: {
			type: String,
			required: false,
		},
		description: {
			type: String,
			required: false,
		},
		skills: {
			type: [String],
			default: [],
		},
		image: {
			type: String,
			required: false,
		},
		contacts: {
			github: {
				link: {
					type: String,
					required: false,
				},
				slug: {
					type: String,
					required: false,
					default: "github",
				}
			},
			linkedin: {
				link: {
					type: String,
					required: false,
				},
				slug: {
					type: String,
					required: false,
					default: "linkedin",
				}
			},
			contactEmail: {
				link: {
					type: String,
					required: false,
				},
				slug: {
					type: String,
					required: false,
					default: "contactEmail",
				}
			}
		}
	},
	{ timestamps: true, versionKey: false }
);

const Admins =
	mongoose.models.Admins<AdminsType> ||
	mongoose.model<AdminsType>("Admins", adminsSchema);

export default Admins;
