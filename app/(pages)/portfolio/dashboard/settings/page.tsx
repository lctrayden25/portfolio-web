import { listImages } from "@/lib/backend/firebaseStorage";
import SettingsPageClient from "./page-client";

export default async function SettingsPage({
	searchParams,
}: {
	searchParams: { section?: string };
}) {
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
		<SettingsPageClient
			initialSection={searchParams.section}
			initialFiles={files}
			initialPageToken={nextPageToken}
		/>
	);
}
