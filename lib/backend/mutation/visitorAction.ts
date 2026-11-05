"use server";

import dbConnect from "../dbConnect";
import Visitors from "@/models/visitors";
import { stamp, text } from "../helper";
import { refreshVisitorData } from "../query/visitorQuery";
import { generateRandomToken, hashToken } from "@/lib/shared";
import { isVisitorType, VisitorType } from "@/lib/backend/type/enum";
import { cookies } from "next/headers";
export interface VisitorData {
    visitorToken: string;
    visitorUrl: string;
    expiresAt: string | null;
    usedAt: string | null;
    remarks: string | null;
    type: VisitorType;
    createdAt: string;
}

export type VisitorSession = Pick<VisitorData, "expiresAt" | "usedAt" | "remarks">

function visitorOf(doc: {
    _id: unknown;
    visitorToken: unknown;
    visitorUrl: unknown;
    expiresAt: unknown;
    usedAt: unknown;
    remarks: unknown;
    type: unknown;
    createdAt: unknown;
}): VisitorData | null {
    if (typeof doc !== "object" || doc === null) return null;
    return {
        visitorToken: text(doc.visitorToken),
        visitorUrl: text(doc.visitorUrl),
        expiresAt: stamp(doc.expiresAt),
        usedAt: stamp(doc.usedAt),
        remarks: text(doc.remarks),
        type: isVisitorType(doc.type) ? doc.type : VisitorType.TESTER,
        createdAt: stamp(doc.createdAt),
    }
}

export async function generateVisitorTokenUrl(
    origin: string,
    remarks: string | null = null,
    type: VisitorType = VisitorType.TESTER,
) {

    const visitorTokenPlain = generateRandomToken()
    const visitorTokenHashed = hashToken(visitorTokenPlain);

    try {
        if (!origin) return { error: "Origin is required" }
        if (type && !isVisitorType(type)) return { error: "Visitor type is invalid" }
        console.log({ generateVisitorTokenUrl: { visitorTokenHashed } })

        await dbConnect();
        const visitorUrl = `${origin}/portfolio?visitorToken=${visitorTokenPlain}`;
        // const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString();
        const visitor = await Visitors.create({
            visitorToken: visitorTokenHashed,
            visitorUrl,
            remarks,
            type,
        }).then(doc => doc.toObject());
        await refreshVisitorData();
        // List/delete use the hashed token (same as DB). Plain token lives only in visitorUrl.
        return {
            visitorToken: visitorTokenHashed,
            visitorUrl,
            expiresAt: null,
            usedAt: null,
            remarks,
            type,
            createdAt: stamp(visitor.createdAt),
        } satisfies VisitorData;
    } catch (error) {
        console.error({ error, visitorTokenPlain });
        return { error: "Failed to generate visitor token URL" };
    }
}

export async function validateVisitorToken(visitorToken: string) {
    try {
        console.log("access and validate visitor token")
        if (!visitorToken) {
            return { error: "Visitor token is required", success: false as const };
        }
        await dbConnect();

        const visitorTokenHashed = hashToken(visitorToken);
        const visitor = await Visitors.findOne({ visitorToken: visitorTokenHashed }).select("visitorUrl visitorToken expiresAt usedAt")

        if (!visitor) {
            return { error: "Visitor token is invalid", success: false as const };
        }

        const visitorData = visitorOf(visitor);

        if (!visitorData?.visitorUrl) throw new Error("Invalid visitor data");

        // if (visitorData?.usedAt) throw new Error("Visitor token has already been used")

        if (visitorData?.expiresAt && new Date(visitorData.expiresAt) < new Date()) throw new Error("Visitor token has expired")

        const usedAt = new Date().toISOString();
        const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString();
        await Visitors.updateOne({ visitorToken: visitorTokenHashed }, { $set: { usedAt, expiresAt } });

        // Cookie must be set on the Route Handler's NextResponse, not here.
        await refreshVisitorData();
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

export async function deleteVisitorToken(visitorToken: string) {
    try {
        if (!visitorToken) {
            return { error: "Visitor token is required", success: false as const };
        }
        await dbConnect();

        // List rows from DB already store the hash; freshly generated rows may still
        // send the plain token. Match either so delete works for both.
        console.log({ deleteVisitorToken: { visitorToken } })
        const result = await Visitors.deleteOne({
            visitorToken,
        });

        if (result.deletedCount === 0) {
            return { error: "Visitor token not found", success: false as const };
        }
        await refreshVisitorData();
        return { success: true as const };
    } catch (error) {
        console.error(error);
        return { error: "Failed to delete visitor token", success: false as const };
    }
}

export async function getVisitorSession(): Promise<VisitorSession | null> {
    try {
        const cookieStore = await cookies();
        const visitorToken = cookieStore.get("visitorToken")?.value;
        if (!visitorToken) return null;

        await dbConnect();
        const visitor = await Visitors.findOne({
            visitorToken: hashToken(visitorToken),
        })
            .select("expiresAt usedAt remarks")
            .lean<{ expiresAt?: unknown; usedAt?: unknown; remarks?: unknown } | null>();
        if (!visitor) return null;

        return {
            expiresAt: stamp(visitor.expiresAt),
            usedAt: stamp(visitor.usedAt) || null,
            remarks: text(visitor.remarks),
        };
    } catch (error) {
        console.error(error);
        return null;
    }
}

/** Invalidate a visitor link so it can no longer be used. */
export async function dismissVisitorToken(visitorToken: string) {
    try {
        if (!visitorToken) {
            return { error: "Visitor token is required", success: false as const };
        }
        await dbConnect();
        const now = new Date().toISOString();
        const result = await Visitors.updateOne(
            { visitorToken },
            { $set: { usedAt: now, expiresAt: now } }
        );
        if (result.matchedCount === 0) {
            return { error: "Visitor token not found", success: false as const };
        }
        await refreshVisitorData();
        return { success: true as const, usedAt: now, expiresAt: now };
    } catch (error) {
        console.error(error);
        return { error: "Failed to dismiss visitor token", success: false as const };
    }
}


export async function clearVisitorTokenCookies() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete("visitorToken");
        return { success: true as const };
    } catch (error) {
        console.error(error);
        return { error: "Failed to clear visitor session cookie", success: false as const };
    }
}