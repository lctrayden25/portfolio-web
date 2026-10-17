"use server";

import Admins from "@/models/admins";
import { projectTagNames } from "@/lib/backend/helper/projectTags";
import dbConnect from "../dbConnect";
import { revalidateTag, unstable_cache } from "next/cache";

const SKILL_TAG = "skills";

async function listSkills(): Promise<string[]> {
    try {
        await dbConnect();
        const admin = await Admins.findOne().select("skills").lean();
        if (!admin || Array.isArray(admin)) return [];
        return projectTagNames(admin.skills);
    } catch (error) {
        console.log(error);
        return [];
    }
}

const readSkills = unstable_cache(listSkills, [SKILL_TAG], { tags: [SKILL_TAG] });

export async function getSkills(): Promise<string[]> {
    try {
        return await readSkills();
    } catch {
        return [];
    }
}

export async function refreshSkills() {
    await revalidateTag(SKILL_TAG, { expire: 0 });
}
