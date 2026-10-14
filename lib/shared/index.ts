import { createHash, randomBytes } from "crypto";

export function generateRandomToken(): string {
    return randomBytes(32).toString("hex");
}

export function hashToken(token: string) {
    return createHash("sha256").update(token).digest("hex");
}
