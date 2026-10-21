import { Schema, model, models } from "mongoose";
import { DocumentResult } from "./base";

interface EmailsType extends DocumentResult<EmailsType> {
    subject: string;
    fromEmail: string;
    toEmail: string;
    body: string;
    messageId: string;
}

const emailsSchema = new Schema<EmailsType>(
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

const Emails = models.Emails || model<EmailsType>("Emails", emailsSchema);
export default Emails;
