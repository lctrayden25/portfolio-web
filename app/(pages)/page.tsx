import dbConnect from "@/lib/backend/dbConnect";
import Logs from "@/models/logs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Index() {
	await dbConnect();
	const headersList = headers();
	const referer = headersList.get("referer");

	if (referer) {
		const url = new URL(referer);
		if (
			process.env.NODE_ENV === "production"
			// url.origin !== process.env.NEXT_PUBLIC_PRODUCTION_API_URL
		) {
			await Logs.create({ referer });
		}
	}

	redirect("/portfolio");
}
