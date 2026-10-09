import mongoose, { Mongoose } from "mongoose";
import { DocumentResult } from "./base";
const { Schema } = mongoose as Mongoose;

interface LogsType extends DocumentResult<LogsType> { }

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
	mongoose.models.Logs<LogsType> ||
	mongoose.model<LogsType>("Logs", logsSchema);

export default Logs;
