import { listImages } from "@/lib/backend/firebaseStorage";
import SettingsPageClient from "./page-client";
import { VisitorData } from "@/lib/backend/mutation/visitorAction";
import { readCachedVisitorData } from "@/lib/backend/query/visitorQuery";
import { listTags, type TagItem } from "@/lib/backend/query/tagQuery";

export default async function SettingsPage(
	props: {
		searchParams: Promise<{ section?: string }>;
	}
) {
	const searchParams = await props.searchParams;
	let files: { name: string; url: string }[] = [];
	let nextPageToken: string | null = null;
	let visitorData: VisitorData[] | null = null;
	let tags: TagItem[] = [];

	try {
		const page = await listImages();
		files = page.files;
		nextPageToken = page.nextPageToken;
	} catch (error) {
		console.log(error);
	}

	try {
		visitorData = await readCachedVisitorData();
	} catch (error) {
		console.log(error);
	}

	try {
		tags = await listTags();
	} catch (error) {
		console.log(error);
	}

	return (
		<SettingsPageClient
			initialSection={searchParams.section}
			initialFiles={files}
			initialPageToken={nextPageToken}
			initialVisitorData={visitorData}
			initialTags={tags}
		/>
	);
}
