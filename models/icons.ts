import mongoose, { Mongoose } from "mongoose";
import { DocumentResult } from "./base";
const { Schema } = mongoose as Mongoose;

interface IconsType extends DocumentResult<IconsType> {
    name: string;
    pack: string;
    icon: string;
}

const iconsSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    pack: {
        type: String,
        required: true,
        trim: true,
    },
    icon: {
        type: String,
        required: true,
        trim: true,
    },
});

const Icons = mongoose.models.Icon<IconsType> || mongoose.model<IconsType>("Icon", iconsSchema);

export default Icons;