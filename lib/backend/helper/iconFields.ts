import { iconExportName, isIconPackId } from "@/lib/frontend/helper/iconPacks";

const MAX_NAME_LENGTH = 80;

export function iconDisplayName(value: unknown) {
	if (typeof value !== "string") return null;
	const name = value.trim();
	if (!name || name.length > MAX_NAME_LENGTH) return null;
	return name;
}

export function parseIconFields(body: {
	name?: unknown;
	pack?: unknown;
	icon?: unknown;
}) {
	const name = iconDisplayName(body?.name);
	const pack = isIconPackId(body?.pack) ? body.pack : null;
	const icon = iconExportName(body?.icon);
	if (!name || !pack || !icon) return null;
	return { name, pack, icon };
}
