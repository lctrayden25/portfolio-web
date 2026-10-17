"use client";

import { createElement } from "react";
import type { IconType } from "react-icons";
import * as AiIcons from "react-icons/ai";
import * as BsIcons from "react-icons/bs";
import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";
import * as TbIcons from "react-icons/tb";
import {
	ICON_PACKS,
	type IconPackId,
	isIconPackId,
} from "@/lib/shared/iconPacks";

const packs: Record<IconPackId, Record<string, IconType>> = {
	ai: AiIcons as Record<string, IconType>,
	fa: FaIcons as Record<string, IconType>,
	si: SiIcons as Record<string, IconType>,
	tb: TbIcons as Record<string, IconType>,
	bs: BsIcons as Record<string, IconType>,
};

const nameCache = new Map<IconPackId, string[]>();

export function getIconComponent(pack: string, icon: string): IconType | null {
	if (!isIconPackId(pack)) return null;
	const Component = packs[pack][icon];
	return typeof Component === "function" ? Component : null;
}

export function IconPreview({
	pack,
	icon,
	className = "h-6 w-6 shrink-0 text-white",
}: {
	pack: string;
	icon: string;
	className?: string;
}) {
	const iconComponent = getIconComponent(pack, icon);
	if (!iconComponent) {
		return (
			<span className="inline-flex h-5 w-5 items-center justify-center text-xs text-zinc-600">
				—
			</span>
		);
	}
	return createElement(iconComponent as IconType, { className });
}

export function listPackIconNames(pack: IconPackId) {
	const cached = nameCache.get(pack);
	if (cached) return cached;
	const names = Object.keys(packs[pack])
		.filter((name) => /^[A-Z]/.test(name) && typeof packs[pack][name] === "function")
		.sort((a, b) => a.localeCompare(b));
	nameCache.set(pack, names);
	return names;
}

export function searchPackIcons(pack: IconPackId, query: string, limit = 80) {
	const needle = query.trim().toLowerCase();
	const names = listPackIconNames(pack);
	if (!needle) return names.slice(0, limit);
	return names.filter((name) => name.toLowerCase().includes(needle)).slice(0, limit);
}

export { ICON_PACKS, isIconPackId };
export type { IconPackId };
