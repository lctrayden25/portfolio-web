import { VisitorType } from "@/lib/backend/type/enum";
import { Schema, model, models } from "mongoose";

const visitorsSchema = new Schema({
    visitorToken: {
        type: String,
        required: true,
        unique: true
    },
    visitorUrl: {
        type: String,
        required: true,
    },
    usedAt: {
        type: Date,
        default: null
    },
    expiresAt: {
        type: Date,
        default: null
    },
    name: {
        type: String,
        required: false,
        default: null
    },
    remarks: {
        type: String,
        required: false,
        default: null
    },
    type: {
        type: String,
        required: false,
        nullable: true,
        enum: Object.values(VisitorType),
        default: VisitorType.TESTER
    }
}, {
    timestamps: true,
    updatedAt: false
});

const Visitors = models.Visitors || model("Visitors", visitorsSchema);

export default Visitors;
