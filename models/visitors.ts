import { Schema, model, models } from "mongoose";

const visitorsSchema = new Schema({
    visitToken: {
        type: String,
        required: true,
        unique: true
    },
    usedAt: {
        type: Date,
        default: null
    },
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 1000 * 60 * 60 * 24 * 2) // 2 days
    }
}, {
    timestamps: true,
});

const Visitors = models.Visitors || model("Visitors", visitorsSchema);

export default Visitors;