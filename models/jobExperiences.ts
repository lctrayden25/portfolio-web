import mongoose from "mongoose";
import { DocumentResult } from "./base";

interface JobExperiencesType extends DocumentResult<JobExperiencesType> {
    company: string;
    position: string;
    description: string;
    technologies: string[];
    startDate: Date;
    endDate: Date;
    isCurrent: boolean;
    adminUserId: mongoose.Schema.Types.ObjectId;
}

const jobExperiencesSchema = new mongoose.Schema<JobExperiencesType>({
    company: { type: String, required: true },
    position: { type: String, required: true },
    description: { type: String, required: false, default: null },
    technologies: { type: [String], required: false, default: [] },
    startDate: { type: Date, required: false, default: null },
    endDate: { type: Date, required: false, default: null },
    isCurrent: { type: Boolean, required: true, default: false },
    adminUserId: {
        type: mongoose.Schema.Types.ObjectId, ref: "Admins", required: true
    },
});

const JobExperiences = mongoose.model<JobExperiencesType>("JobExperiences", jobExperiencesSchema);

export default JobExperiences;