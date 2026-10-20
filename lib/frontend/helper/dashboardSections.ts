export const dashboardSections = [
	{ id: "projects", label: "Projects" },
	{ id: "job-experience", label: "Job Experience" },
] as const;

export type DashboardSectionId = (typeof dashboardSections)[number]["id"];

export const defaultDashboardSection: DashboardSectionId =
	dashboardSections[0].id;

export function resolveDashboardSection(
	value: string | null | undefined
): DashboardSectionId {
	return (
		dashboardSections.find((item) => item.id === value)?.id ??
		defaultDashboardSection
	);
}

export function dashboardSectionUrl(id: DashboardSectionId) {
	const url = new URL(window.location.href);
	if (id === defaultDashboardSection) {
		url.searchParams.delete("section");
	} else {
		url.searchParams.set("section", id);
	}
	return `${url.pathname}${url.search}`;
}
