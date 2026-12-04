"use server"
import Visitors from "@/models/visitors";
import dbConnect from "../dbConnect"
import { revalidateTag, unstable_cache } from "next/cache";
import { stamp, text } from "../helper";
import { VisitorData } from "../mutation/visitorAction";
import { isVisitorType, VisitorType } from "../type/enum";

const VISITOR_TAG = "visitors";

export async function getVisitorData() {
    try {
        await dbConnect();
        const visitors = await Visitors.find()
            .select("visitorToken visitorUrl expiresAt usedAt name remarks type createdAt")
            .sort({ createdAt: -1 })
            .lean();

        return visitors.map((visitor) => {
            return {
                visitorToken: text(visitor.visitorToken),
                visitorUrl: text(visitor.visitorUrl),
                expiresAt: stamp(visitor.expiresAt),
                usedAt: stamp(visitor.usedAt) || null,
                name: text(visitor.name) || null,
                remarks: text(visitor.remarks) || null,
                type: isVisitorType(visitor.type) ? visitor.type : VisitorType.TESTER,
                createdAt: stamp(visitor.createdAt),
            } as VisitorData;
        });

    } catch (error) {
        console.error({ error });
        return null
    }
}

export async function readCachedVisitorData() {
    try {
        return unstable_cache(getVisitorData, ["visitors"], { tags: [VISITOR_TAG] })() ?? [];
    } catch (error) {
        console.error({ error });
        return null
    }
}

export async function refreshVisitorData() {
    revalidateTag(VISITOR_TAG, { expire: 0 });
}