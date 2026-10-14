import { revalidateTag, unstable_cache } from "next/cache";
import dbConnect from "@/lib/backend/dbConnect";
import Projects from "@/models/projects";
import { ProjectStatus } from "@/utils/constant";
import { projectTagNames } from "@/lib/backend/helper/projectTags";
import { stamp, text } from "../helper";

export type StoredProject = {
	_id: string;
	name: string;
	imageSrc: string;
	tags: string[];
	descriptions: string;
	jobTitle: string;
	status?: string;
	createdAt: string;
	updatedAt: string;
};

const PROJECT_TAG = "projects";


async function readProjects(status?: ProjectStatus): Promise<StoredProject[]> {
	await dbConnect();
	const docs = await Projects.find(status ? { status } : {})
		.select("name imageSrc tags descriptions status createdAt updatedAt")
		.sort({ developedAt: -1 })
		.lean();

	return docs.map((doc) => ({
		_id: String(doc._id),
		name: text(doc.name),
		jobTitle: text(doc.jobTitle),
		imageSrc: text(doc.imageSrc),
		tags: projectTagNames(doc.tags),
		descriptions: text(doc.descriptions),
		status: text(doc.status) || undefined,
		createdAt: stamp(doc.createdAt),
		updatedAt: stamp(doc.updatedAt),
	}));
}

const readPublished = unstable_cache(
	() => readProjects(ProjectStatus.Published),
	["projects-published"],
	{ tags: [PROJECT_TAG] }
);

const readAll = unstable_cache(() => readProjects(), ["projects-all"], {
	tags: [PROJECT_TAG],
});

export async function getPublishedProjects() {
	try {
		return await readPublished();
	} catch (error) {
		console.log(error);
		return [];
	}
}

export async function getDashboardProjects() {
	try {
		return await readAll();
	} catch (error) {
		console.log(error);
		return [];
	}
}

export async function refreshProjects() {
	await revalidateTag(PROJECT_TAG, { expire: 0 });
}
