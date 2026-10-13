const FALLBACK_SITE_URL = "https://www.raydenli.dev";

export function siteUrl() {
	const fromEnv =
		process.env.NEXT_PUBLIC_PRODUCTION_API_URL ||
		process.env.NEXT_PUBLIC_LOCAL_API_URL ||
		FALLBACK_SITE_URL;
	try {
		return new URL(fromEnv).origin;
	} catch {
		return FALLBACK_SITE_URL;
	}
}

export function absoluteUrl(path = "/") {
	return new URL(path, `${siteUrl()}/`).toString();
}
