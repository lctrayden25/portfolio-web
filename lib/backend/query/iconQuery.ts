import dbConnect from "@/lib/backend/dbConnect";
import { text } from "@/lib/backend/helper";
import Icons from "@/models/icons";

export type IconItem = {
	id: string;
	name: string;
	pack: string;
	icon: string;
};

export async function listIcons(): Promise<IconItem[]> {
	try {
		await dbConnect();
		const icons = await Icons.find()
			.select("name pack icon")
			.sort({ name: 1 })
			.lean();
		return icons
			.map((item) => ({
				id: String(item._id),
				name: text(item.name),
				pack: text(item.pack),
				icon: text(item.icon),
			}))
			.filter((item) => item.name && item.pack && item.icon);
	} catch (error) {
		console.log(error);
		return [];
	}
}
