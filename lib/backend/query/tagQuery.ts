import dbConnect from "@/lib/backend/dbConnect";
import { text } from "@/lib/backend/helper";
import Tags from "@/models/tags";

export async function listTagNames() {
	try {
		await dbConnect();
		const tags = await Tags.find().select("name").sort({ name: 1 }).lean();
		return tags
			.map((tag) => text(tag.name))
			.filter((name) => name.length > 0);
	} catch (error) {
		console.log(error);
		return [];
	}
}
