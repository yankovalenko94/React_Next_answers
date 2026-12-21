import useSWR from "swr";

export function useAsyncData(key, load) {
	const { data, error, isLoading } = useSWR(key, () => load(), {
		refreshInterval: 60_000,
		revalidateOnFocus: true,
		revalidateOnMount: true,
	});

	return { data: data ?? [], loading: isLoading, error };
}
