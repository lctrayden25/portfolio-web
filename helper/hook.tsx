// import { useCallback, useEffect, useState } from "react";

// export const useApiDomain = () => {
// 	const env = process.env.NODE_ENV;
// 	let domain = null;
// 	if (env == "development") {
// 		// domain = process.env.NEXT_PUBLIC_LOCAL_API_URL;
// 		domain = process.env.NEXT_PUBLIC_LOCAL_API_URL;
// 	} else if (env == "production") {
// 		domain = process.env.NEXT_PUBLIC_PRODUCTION_API_URL;
// 	}

// 	return { env, domain };
// };

// export const useFetch = (endpoint: string, method: string) => {
// 	const { domain } = useApiDomain();

// 	const [data, setData] = useState();
// 	const [loading, setLoading] = useState<boolean>(false);
// 	const [error, setError] = useState("");

// 	// if(!endpoint || !method) return;

// 	const fetchData = useCallback(async () => {
// 		try {
// 			setLoading(true);
// 			const res = await fetch(`${domain}${endpoint}`, {
// 				method,
// 			});
// 			const resData = await res?.json();
// 			if (resData?.error) {
// 				setError("Something went wrong");
// 			}
// 			setData(resData);
// 			setLoading(false);
// 		} catch (err) {
// 			setError(err as any);
// 			setLoading(false);
// 			console.log(error);
// 		}
// 	}, [domain, endpoint, error, method]);

// 	const refetch = useCallback(async () => {
// 		fetchData();
// 	}, [fetchData]);

// 	useEffect(() => {
// 		if (!data) {
// 			fetchData();
// 		}
// 	}, [data, fetchData]);

// 	return { error, data, loading, refetch };
// };

// export const useMsgToast = () => {};

// export const useMediaQuery = (mediaQuery: string) => {
// 	const [matches, setMatches] = useState(window.matchMedia(mediaQuery).matches);

// 	useEffect(() => {
// 		window
// 			.matchMedia(mediaQuery)
// 			.addEventListener("change", (e) => setMatches(e.matches));
// 	}, [matches, mediaQuery]);

// 	return matches;
// };
