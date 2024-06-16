import mongoose, { Mongoose } from "mongoose";
const { Schema } = mongoose as Mongoose;

interface documentResult<T> {
	_doc: T;
}

interface LogsType extends documentResult<LogsType> {}

const logsSchema = new Schema(
	{
		referer: {
			type: String,
			required: true,
		},
	},
	{ timestamps: true, versionKey: false }
);

const Logs =
	mongoose.models.Posts<LogsType> ||
	mongoose.model<LogsType>("Posts", logsSchema);

export default Logs;
