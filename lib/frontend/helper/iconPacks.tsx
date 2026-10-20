"use client";

import { createElement, use } from "react";
import type { IconType } from "react-icons";

const ICON_PACKS = ["ai", "fa", "si", "tb", "bs"] as const;

type IconPackId = (typeof ICON_PACKS)[number];

export const iconPackOptions = ICON_PACKS.map((pack) => ({
	value: pack,
	label: pack,
}));

// import the pack module dynamically
function packModule(imported: Promise<unknown>) {
	return imported as Promise<Record<string, IconType>>;
}

// check if the value is a valid icon pack id
// e.g. "ai", "fa", "si", "tb", "bs"
function isIconPackId(value: unknown): value is IconPackId {
	return typeof value === "string" && ICON_PACKS.includes(value as IconPackId);
}

// check if the value is a valid icon export name
// e.g. "AiFillHome", "FaFacebook", "SiTwitter", "TbBrandTwitter", "BsFillHouseFill"
function iconExportName(value: unknown) {
	if (typeof value !== "string") return null;
	const name = value.trim();
	if (!/^[A-Za-z][A-Za-z0-9]*$/.test(name) || name.length > 80) return null;
	return name;
}


// load the pack module dynamically
// e.g. "react-icons/ai", "react-icons/fa", "react-icons/si", "react-icons/tb", "react-icons/bs"
const loaders: Record<IconPackId, () => Promise<Record<string, IconType>>> = {
	ai: () => packModule(import("react-icons/ai")),
	fa: () => packModule(import("react-icons/fa")),
	si: () => packModule(import("react-icons/si")),
	tb: () => packModule(import("react-icons/tb")),
	bs: () => packModule(import("react-icons/bs")),
};

// cache the pack module
const packCache = new Map<IconPackId, Promise<Record<string, IconType>>>();
const resolvedPacks = new Map<IconPackId, Record<string, IconType>>();
const nameCache = new Map<IconPackId, string[]>();
const emptyPack = Promise.resolve({} as Record<string, IconType>);

function loadPack(pack: IconPackId) {
	const cached = packCache.get(pack);
	if (cached) return cached;
	const pending = loaders[pack]().then((icons) => {
		resolvedPacks.set(pack, icons);
		return icons;
	});
	packCache.set(pack, pending);
	return pending;
}

// use the pack module
// e.g. "AiFillHome", "FaFacebook", "SiTwitter", "TbBrandTwitter", "BsFillHouseFill"
export function useIconPack(pack: string) {
	return use(isIconPackId(pack) ? loadPack(pack) : emptyPack);
}

// check if the icon exists in the pack
// e.g. "AiFillHome", "FaFacebook", "SiTwitter", "TbBrandTwitter", "BsFillHouseFill"
export async function hasIcon(pack: string, icon: string) {
	if (!isIconPackId(pack)) return false;
	const icons = await loadPack(pack);
	return typeof icons[icon] === "function";
}

// display the icon preview
// e.g. <IconPreview pack="ai" icon="AiFillHome" className="h-6 w-6 shrink-0 text-white" />
export function IconPreview({
	pack,
	icon,
	className = "h-6 w-6 shrink-0 text-white",
}: {
	pack: string;
	icon: string;
	className?: string;
}) {
	const icons = use(isIconPackId(pack) ? loadPack(pack) : emptyPack);
	const Icon = icons[icon];
	if (typeof Icon !== "function") {
		return (
			<span className="inline-flex h-5 w-5 items-center justify-center text-xs text-zinc-600">
				—
			</span>
		);
	}
	return createElement(Icon, { className });
}

function listPackIconNames(pack: IconPackId) {
	const cached = nameCache.get(pack);
	if (cached) return cached;
	const icons = resolvedPacks.get(pack);
	if (!icons) return [];
	const names = Object.keys(icons)
		.filter((name) => /^[A-Z]/.test(name) && typeof icons[name] === "function")
		.sort((a, b) => a.localeCompare(b));
	nameCache.set(pack, names);
	return names;
}

// search the icon names in the pack
export function searchPackIcons(pack: IconPackId, query: string, limit = 80) {
	const needle = query.trim().toLowerCase();
	const names = listPackIconNames(pack);
	if (!needle) return names.slice(0, limit);
	return names.filter((name) => name.toLowerCase().includes(needle)).slice(0, limit);
}

export { ICON_PACKS, isIconPackId, iconExportName };
export type { IconPackId };
