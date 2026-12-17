import { useEffect, useState } from "react";

export function useAsyncData(load, initialData = []) {
	const [data, setData] = useState(initialData);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		setLoading(true);
		setError(null);

		load({ signal: controller.signal })
			.then((result) => {
				if (!controller.signal.aborted) setData(result);
			})
			.catch((requestError) => {
				if (requestError.name != "AbortError") setError(requestError);
			})
			.finally(() => {
				if (!controller.signal.aborted) setLoading(false);
			});

		return () => controller.abort();
	}, [load]);

	return { data, loading, error };
}
