import { apiGet } from "./api";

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

export async function getProducts(options) {
	const products = await apiGet("/api/products", options);
	return products.map(adaptProduct);
}
