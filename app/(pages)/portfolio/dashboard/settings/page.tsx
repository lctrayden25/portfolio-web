import { listImages } from "@/lib/backend/firebaseStorage";
import SettingsPageClient from "./page-client";
import { VisitorData } from "@/lib/backend/mutation/visitorAction";
import { listIcons, type IconItem } from "@/lib/backend/query/iconQuery";
import { readCachedVisitorData } from "@/lib/backend/query/visitorQuery";
import { listTags, type TagItem } from "@/lib/backend/query/tagQuery";
import { resolveSettingsSection } from "@/lib/frontend/helper/settingsSections";

export default async function SettingsPage(
	props: {
		searchParams: Promise<{ section?: string }>;
	}
) {
	const searchParams = await props.searchParams;
	const section = resolveSettingsSection(searchParams.section);

	// Firebase listing is the slow part — only block first paint when Storage is open.
	const [storagePage, visitorData, tags, icons] = await Promise.all([
		section === "storage"
			? listImages().catch((error) => {
				console.log(error);
				return { files: [] as { name: string; url: string }[], nextPageToken: null };
			})
			: Promise.resolve({
				files: [] as { name: string; url: string }[],
				nextPageToken: null,
			}),
		readCachedVisitorData().catch((error) => {
			console.log(error);
			return null as VisitorData[] | null;
		}),
		listTags().catch((error) => {
			console.log(error);
			return [] as TagItem[];
		}),
		listIcons().catch((error) => {
			console.log(error);
			return [] as IconItem[];
		}),
	]);

	return (
		<SettingsPageClient
			initialSection={section}
			initialFiles={storagePage.files}
			initialPageToken={storagePage.nextPageToken}
			storagePrefetched={section === "storage"}
			initialVisitorData={visitorData}
			initialTags={tags}
			initialIcons={icons}
		/>
	);
}
