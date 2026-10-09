import mongoose from "mongoose";
import { DocumentResult } from "./base";

interface LanguagesType extends DocumentResult<LanguagesType> { }

const languagesSchema = new mongoose.Schema({
    name: { type: String, required: true },
    code: { type: String, required: true },
});

export default mongoose.models.Languages<LanguagesType> || mongoose.model<LanguagesType>("Languages", languagesSchema);