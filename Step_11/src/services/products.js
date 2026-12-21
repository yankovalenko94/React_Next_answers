import { apiGet } from "./api.js";

const euroFormatter = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "EUR",
});

export function adaptProduct({ currency, category, price, ...product }) {
	return {
		...product,
		category: category.charAt(0).toUpperCase() + category.slice(1),
		price: currency === "EUR" ? euroFormatter.format(price) : "ERR CURR",
	};
}

export async function getProducts({ category, ...options } = {}) {
	const path = category
		? `/api/products?category=${encodeURIComponent(category)}`
		: "/api/products";
	const products = await apiGet(path, options);
	return products.map(adaptProduct);
}

export async function getProduct(id, options) {
	const product = await apiGet(
		`/api/products/${encodeURIComponent(id)}`,
		options,
	);
	return adaptProduct(product);
}
