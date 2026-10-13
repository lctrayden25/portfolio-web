import { Schema, model, models } from "mongoose";

const visitorsSchema = new Schema({
    visitToken: {
        type: String,
        required: true,
        unique: true
    },
    isUsed: {
        type: Boolean,
        default: false
    },
    usedAt: {
        type: Date,
        default: null
    },
    expiresAt: {
        type: Date,
        default: Date.now() + 1000 * 60 * 60 * 24 * 2 // 2 days
    }
}, {
    timestamps: true,
});

const Visitors = models.Visitors || model("Visitors", visitorsSchema);

export default Visitors;