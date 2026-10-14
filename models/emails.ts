import { Schema, model, models } from "mongoose";

const emailsSchema = new Schema(
    {
        subject: { type: String, required: true },
        fromEmail: { type: String, required: true },
        toEmail: { type: String, required: true },
        body: { type: String, required: true },
        messageId: { type: String },
    },
    {
        timestamps: {
            createdAt: "sentAt",
            updatedAt: false,
        },
    }
);

const Emails = models.Emails || model("Emails", emailsSchema);
export default Emails;
