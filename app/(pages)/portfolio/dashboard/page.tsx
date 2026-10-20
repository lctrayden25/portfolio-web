import { getDashboardProjects } from "@/lib/backend/query/projectQuery";
import { resolveDashboardSection } from "@/lib/frontend/helper/dashboardSections";
import DashboardPageClient, {
	type DashboardProject,
} from "./page-client";

export default async function DashboardPage(props: {
	searchParams: Promise<{ section?: string }>;
}) {
	const searchParams = await props.searchParams;
	const projects = (await getDashboardProjects()) as DashboardProject[];
	return (
		<DashboardPageClient
			projects={projects}
			initialSection={resolveDashboardSection(searchParams.section)}
		/>
	);
}
