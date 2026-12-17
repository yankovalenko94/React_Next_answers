export const API_BASE_URL = "https://jewelry-api-p0u7.onrender.com";

export async function apiGet(path, { apiKey, signal } = {}) {
	const url = new URL(path, API_BASE_URL);
	if (apiKey) url.searchParams.set("apiKey", apiKey);

	const response = await fetch(url, { signal });
	if (!response.ok) {
		throw new Error(
			`Request failed: ${response.status} ${response.statusText}`,
		);
	}
	return response.json();
}
