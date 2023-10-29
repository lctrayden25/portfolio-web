import mongoose from "mongoose";
const Schema = mongoose.Schema;

const admin = new Schema({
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

const Admin = mongoose.model("Admin", admin);

export default Admin;