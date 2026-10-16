import dbConnect from "@/lib/backend/dbConnect";
import { text } from "@/lib/backend/helper";
import Tags from "@/models/tags";

export type TagItem = { id: string; name: string };

export async function listTags(): Promise<TagItem[]> {
	try {
		await dbConnect();
		const tags = await Tags.find().select("name").sort({ name: 1 }).lean();
		return tags.map((tag) => ({
			id: String(tag._id),
			name: text(tag.name),
		})).filter((tag) => tag.name.length > 0);
	} catch (error) {
		console.log(error);
		return [];
	}
}

export async function listTagNames() {
	try {
		const tags = await listTags();
		return tags.map((tag) => tag.name);
	} catch (error) {
		console.log(error);
		return [];
	}
}
