import { apiGet } from "./api";

export function getProducts(options) {
	return apiGet("/api/products", options);
}
