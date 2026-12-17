import { apiGet } from "./api.js";

const euroFormatter = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "EUR",
});

const statusLabels = {
	new: "New",
	in_progress: "In progress",
	closed: "Closed",
};

export function adaptOrder({ currency, total, status, items, ...order }) {
	return {
		...order,
		items: items
			.map(({ name, quantity }) => `${name} × ${quantity}`)
			.join(", "),
		total: currency === "EUR" ? euroFormatter.format(total) : "ERR CURR",
		status: statusLabels[status] ?? status,
	};
}

export async function getOrders(options) {
	const orders = await apiGet("/api/orders", options);
	return orders.map(adaptOrder);
}
