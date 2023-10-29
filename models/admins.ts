import mongoose, { Mongoose } from "mongoose";
const { Schema } = mongoose as Mongoose;

const admins = new Schema({
	email: {
		type: String,
		required: true,
		unique: true,
	},
	password: {
		type: String,
		required: true,
	},
}, { timestamps: true });

const Admins = mongoose.model("Admins", admins);

export default Admins;
