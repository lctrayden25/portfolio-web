import mongoose from "mongoose";
const Schema = mongoose.Schema;

const admins = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    }
})

const Admins = mongoose.model("Admin", admins);

export default Admins;