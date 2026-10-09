import { headers } from "next/headers";
import DashboardPageClient, {
	type DashboardProject,
} from "./page-client";

export const dynamic = "force-dynamic";

async function getDashboardProjects(): Promise<DashboardProject[]> {
	const headerList = headers();
	const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
	if (!host) return [];

	const proto = headerList.get("x-forwarded-proto") ?? "http";

	try {
		const res = await fetch(`${proto}://${host}/api/project`, {
			cache: "no-store",
		});
		if (!res.ok) return [];
		const data: unknown = await res.json();
		return Array.isArray(data) ? (data as DashboardProject[]) : [];
	} catch (error) {
		console.log(error);
		return [];
	}
}

export default async function DashboardPage() {
	const projects = await getDashboardProjects();
	return <DashboardPageClient projects={projects} />;
}
