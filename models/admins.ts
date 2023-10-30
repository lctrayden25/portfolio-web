import mongoose, { Mongoose } from "mongoose";
const { Schema } = mongoose as Mongoose;

interface DocumentResult<T> {
	_doc: T;
}

interface AdminsType extends DocumentResult<AdminsType> {
	_id: any;
	email: string;
	password: string;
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
	},
	{ timestamps: true, versionKey: false }
);

const Admins =
	mongoose.models.Admins<AdminsType> ||
	mongoose.model<AdminsType>("Admins", adminsSchema);

export default Admins;
