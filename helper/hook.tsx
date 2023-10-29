export const useApi = () => {
	const env = process.env.NODE_ENV;
	let endpoint = null;
	if (env == "development") {
		endpoint = process.env.NEXT_PUBLIC_LOCAL_API_URL;
	} else if (env == "production") {
		endpoint = process.env.NEXT_PUBLIC_PRODUCTION_API_URL;
	}

	return { env, endpoint };
};
