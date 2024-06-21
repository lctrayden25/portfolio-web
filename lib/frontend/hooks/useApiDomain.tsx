export const useApiDomain = () => {
	const env = process.env.NODE_ENV;
	let domain = null;
	if (env == "development") {
		// domain = process.env.NEXT_PUBLIC_LOCAL_API_URL;
		domain = process.env.NEXT_PUBLIC_LOCAL_API_URL;
	} else if (env == "production") {
		domain = process.env.NEXT_PUBLIC_PRODUCTION_API_URL;
	}

	return { env, domain };
};
