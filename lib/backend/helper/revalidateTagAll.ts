'use server';

import { refreshPosts } from "../query/postQuery";
import { refreshProjects } from "../query/projectQuery";
import { refreshVisitorData } from "../query/visitorQuery";
import { refreshSkills } from "../query/skillQuery";
import { refreshPublicProfile } from "../query/publicProfileQuery";

export async function revalidateTagAll() {
    console.log("Revalidating all tags");
    await refreshPosts();
    await refreshProjects();
    await refreshVisitorData();
    await refreshSkills();
    await refreshPublicProfile();
}