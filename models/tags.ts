import { DocumentResult } from "./base";
import mongoose from "mongoose";
interface TagsType extends DocumentResult<TagsType> { }

const tagsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
});

export default mongoose.models.Tags<TagsType> ||
    mongoose.model<TagsType>("Tags", tagsSchema);