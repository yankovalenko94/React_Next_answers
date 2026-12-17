import { apiGet } from "./api";

export function getOrders(options) {
	return apiGet("/api/orders", options);
}
