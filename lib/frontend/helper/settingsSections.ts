export const settingsSections = [
	{ id: "account", label: "Account" },
	{ id: "tags", label: "Tags" },
	{ id: "storage", label: "Storage" },
	{ id: "visitor", label: "Visitor" },
	{ id: "dev", label: "Dev" },
	{ id: "icons", label: "Icons" },
] as const;

export type SettingsSectionId = (typeof settingsSections)[number]["id"];

export type StorageFile = { name: string; url: string };

export const defaultSettingsSection: SettingsSectionId = settingsSections[0].id;

export function resolveSettingsSection(
	value: string | null | undefined
): SettingsSectionId {
	return (
		settingsSections.find((item) => item.id === value)?.id ??
		defaultSettingsSection
	);
}

export function settingsSectionUrl(id: SettingsSectionId) {
	const url = new URL(window.location.href);
	if (id === defaultSettingsSection) {
		url.searchParams.delete("section");
	} else {
		url.searchParams.set("section", id);
	}
	return `${url.pathname}${url.search}`;
}