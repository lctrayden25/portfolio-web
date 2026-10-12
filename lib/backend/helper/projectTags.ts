// 
/**
 * Convert a string or array of strings into an array of unique tag names.
 * @param value - The string or array of strings to convert.
 * returns An array of unique tag names.
 */
//
export function projectTagNames(value: unknown): string[] {
	const source = Array.isArray(value)
		? value
		: typeof value === "string"
			? value.split("\n")
			: [];
	const names: string[] = [];
	for (const item of source) {
		if (typeof item !== "string") continue;
		const name = item.trim();
		if (!name || names.includes(name)) continue;
		names.push(name);
	}
	return names;
}
