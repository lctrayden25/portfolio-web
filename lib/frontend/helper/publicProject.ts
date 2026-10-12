import { projectTagNames } from "@/lib/backend/helper/projectTags";

export type PublicProject = {
	_id: string;
	name: string;
	imageSrc: string;
	tags: string[];
	descriptions: string;
};

export function toPublicProjects(data: unknown): PublicProject[] {
	if (!Array.isArray(data)) return [];

	return data.flatMap((item) => {
		if (!item || typeof item !== "object") return [];
		const record = item as Record<string, unknown>;
		if (typeof record._id !== "string" || typeof record.name !== "string") {
			return [];
		}

		return [
			{
				_id: record._id,
				name: record.name,
				imageSrc: typeof record.imageSrc === "string" ? record.imageSrc : "",
				tags: projectTagNames(record.tags),
				descriptions:
					typeof record.descriptions === "string" ? record.descriptions : "",
			},
		];
	});
}

export function splitLines(value: string): string[] {
	return value
		.split("\n")
		.map((line) => line.trim())
		.filter((line) => line.length > 0);
}

const IMAGE_HOST = "firebasestorage.googleapis.com";

export function isRenderableImageSrc(src: string): boolean {
	if (src.startsWith("/") && !src.startsWith("//")) return true;
	try {
		const url = new URL(src);
		return url.protocol === "https:" && url.hostname === IMAGE_HOST;
	} catch {
		return false;
	}
}
