import { useCallback, useEffect, useState } from "react";
import { useApiDomain } from "./useApiDomain";

export const useFetch = (endpoint: string, method: string) => {
	const { domain } = useApiDomain();

	const [data, setData] = useState();
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState("");

	// if(!endpoint || !method) return;

	const fetchData = useCallback(async () => {
		try {
			setLoading(true);
			const res = await fetch(`${domain}${endpoint}`, {
				method,
			});
			const resData = await res?.json();
			if (resData?.error) {
				setError("Something went wrong");
			}
			setData(resData);
			setLoading(false);
		} catch (err) {
			setError(err as any);
			setLoading(false);
			console.log(error);
		}
	}, [domain, endpoint, error, method]);

	const refetch = useCallback(async () => {
		fetchData();
	}, [fetchData]);

	useEffect(() => {
		if (!data) {
			fetchData();
		}
	}, [data, fetchData]);

	return { error, data, loading, refetch };
};