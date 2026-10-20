const ICON_PACKS = ["ai", "fa", "si", "tb", "bs"] as const;

type IconPackId = (typeof ICON_PACKS)[number];

// check if the value is a valid icon pack id
// e.g. "ai", "fa", "si", "tb", "bs"
export function isIconPackId(value: unknown): value is IconPackId {
    return typeof value === "string" && (Array.isArray(ICON_PACKS) ? ICON_PACKS.includes(value as IconPackId) : false);
}

// check if the value is a valid icon export name
// e.g. "AiFillHome", "FaFacebook", "SiTwitter", "TbBrandTwitter", "BsFillHouseFill"
export function iconExportName(value: unknown) {
    if (typeof value !== "string") return null;
    const name = value.trim();
    if (!/^[A-Za-z][A-Za-z0-9]*$/.test(name) || name.length > 80) return null;
    return name;
}