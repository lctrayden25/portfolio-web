import dbConnect from "@/lib/backend/dbConnect";
import Logs from "@/models/logs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default function Index() {
	// const referer = headers().get("referer");

	// if (referer && process.env.NODE_ENV === "production") {
	// 	try {
	// 		const url = new URL(referer);
	// 		if (url.origin !== process.env.NEXT_PUBLIC_PRODUCTION_API_URL) {
	// 			void dbConnect()
	// 				.then(() => Logs.create({ referer }))
	// 				.catch((error) => {
	// 					console.log(error);
	// 				});
	// 		}
	// 	} catch (error) {
	// 		console.log(error);
	// 	}
	// }

	redirect("/portfolio");
}
