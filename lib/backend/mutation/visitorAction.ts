"use server";

import { randomUUID } from "crypto";
import dbConnect from "../dbConnect";
import Visitors from "@/models/visitors";
import { stamp, text } from "../helper";

interface Visitor {
    visitorToken: string;
    visitorUrl: string;
    expiresAt: string;
    usedAt: string | null;
}

function visitorOf(doc: {
    _id: unknown;
    visitorToken: unknown;
    visitorUrl: unknown;
    expiresAt: unknown;
    usedAt: unknown;
}): Visitor | null {
    if (typeof doc !== "object" || doc === null) return null;
    return {
        visitorToken: text(doc.visitorToken),
        visitorUrl: text(doc.visitorUrl),
        expiresAt: stamp(doc.expiresAt),
        usedAt: stamp(doc.usedAt)
    }
}

export async function generateVisitorTokenUrl(origin: string) {
    const visitorToken = await randomUUID();
    try {
        if (!origin) return { error: "Origin is required" }

        await dbConnect();
        const visitorUrl = `${origin}/portfolio?visitorToken=${visitorToken}`;
        await Visitors.create({ visitorToken, visitorUrl });
        return { visitorUrl, visitorToken };
    } catch (error) {
        console.error({ error, visitorToken });
        return { error: "Failed to generate visitor token URL" };
    }
}

export async function validateVisitorToken(visitorToken: string) {
    try {
        if (!visitorToken) {
            return { error: "Visitor token is required", success: false as const };
        }
        await dbConnect();

        const visitor = await Visitors.findOne({ visitorToken }).select("visitorUrl visitorToken expiresAt usedAt")
        if (!visitor) {
            return { error: "Visitor token is invalid", success: false as const };
        }

        const visitorData = visitorOf(visitor);

        if (!visitorData?.visitorUrl) throw new Error("Invalid visitor data");

        if (visitorData?.usedAt) throw new Error("Visitor token has already been used")

        if (visitorData?.expiresAt && new Date(visitorData.expiresAt) < new Date()) throw new Error("Visitor token has expired")

        const usedAt = new Date().toISOString();
        await Visitors.updateOne({ visitorToken }, { $set: { usedAt } });

        // Cookie must be set on the Route Handler's NextResponse, not here.
        return {
            visitorToken,
            visitorUrl: visitorData.visitorUrl,
            success: true as const,
        };
    } catch (error) {
        console.error(error);
        return { error: "Failed to validate visitor token. The token may have expired or been used already.", success: false as const };
    }
}