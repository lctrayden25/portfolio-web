export const ICON_PACKS = ["ai", "fa", "si", "tb", "bs"] as const;

export type IconPackId = (typeof ICON_PACKS)[number];

export const iconPackOptions = ICON_PACKS.map((pack) => ({
	value: pack,
	label: pack,
}));

export function isIconPackId(value: unknown): value is IconPackId {
	return typeof value === "string" && ICON_PACKS.includes(value as IconPackId);
}

export function iconExportName(value: unknown) {
	if (typeof value !== "string") return null;
	const name = value.trim();
	if (!/^[A-Za-z][A-Za-z0-9]*$/.test(name) || name.length > 80) return null;
	return name;
}
