import { listImages } from "@/lib/backend/firebaseStorage";
import StorageClient from "./page-client";

export default async function StoragePage() {
	let files: { name: string; url: string }[] = [];
	let nextPageToken: string | null = null;

	try {
		const page = await listImages();
		files = page.files;
		nextPageToken = page.nextPageToken;
	} catch (error) {
		console.log(error);
	}

	return (
		<StorageClient initialFiles={files} initialPageToken={nextPageToken} />
	);
}
