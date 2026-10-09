export const useApiDomain = () => {
	const env = process.env.NODE_ENV;
	// Same Next app serves the pages and /api routes. A relative base keeps
	// the request on the page origin, so localhost vs 127.0.0.1 (or www vs apex)
	// does not turn into a cross-origin fetch.
	const domain = "";

	return { env, domain };
};
