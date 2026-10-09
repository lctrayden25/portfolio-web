import { getDashboardProjects } from "@/lib/backend/projectQuery";
import DashboardPageClient, {
	type DashboardProject,
} from "./page-client";

export default async function DashboardPage() {
	const projects = (await getDashboardProjects()) as DashboardProject[];
	return <DashboardPageClient projects={projects} />;
}
