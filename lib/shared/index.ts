import { createHash, randomBytes } from "crypto";

export function generateRandomToken(): string {
	return randomBytes(16).toString("hex");
}

export function hashToken(token: string): string {
	return createHash("sha256").update(token).digest("hex");
}

type FormatDateOptions = {
	withTime?: boolean;
	timeZone?: string;
	empty?: string;
};

export function formatDate(
	value: string | null | undefined,
	options: FormatDateOptions = {}
) {
	const { withTime = false, timeZone, empty = "" } = options;
	if (!value) return empty;
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return empty;
	return new Intl.DateTimeFormat("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
		...(withTime
			? { hour: "2-digit" as const, minute: "2-digit" as const }
			: {}),
		...(timeZone ? { timeZone } : {}),
	}).format(date);
}

export function formatDateTime(value: string | null | undefined) {
	return formatDate(value, { withTime: true, empty: "—" });
}

export function postDate(value: string) {
	return formatDate(value, { timeZone: "UTC" });
}
