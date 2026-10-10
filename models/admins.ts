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
	image?: string;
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
		image: {
			type: String,
			required: false,
		},
		// contact: {
		// 	type: Object,
		// 	required: false,
		// },
	},
	{ timestamps: true, versionKey: false }
);

const Admins =
	mongoose.models.Admins<AdminsType> ||
	mongoose.model<AdminsType>("Admins", adminsSchema);

export default Admins;
