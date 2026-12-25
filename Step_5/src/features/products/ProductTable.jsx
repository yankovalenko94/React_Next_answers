import { useEffect, useState } from "react";
import { API_BASE_URL } from "../../services/api";
import { getProducts } from "../../services/products";
import { Spinner } from "../../shared/ui/Spinner";
import { ErrorState } from "../../shared/ui/ErrorState";

import styles from "./Products.module.css";

export function ProductTable() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();
		getProducts({ signal: controller.signal })
			.then(setProducts)
			.catch((requestError) => {
				if (requestError.name != "AbortError") setError(requestError);
			})
			.finally(() => {
				if (!controller.signal.aborted) setLoading(false);
			});

		return () => controller.abort();
	}, []);

	if (loading) return <Spinner />;
	if (error) return <ErrorState />;

	return (
		<div className={styles.tablePanel}>
			<div className={styles.tableScroll}>
				<table className={styles.table}>
					<thead>
						<tr>
							<th>Photo</th>
							<th>Name</th>
							<th>Category</th>
							<th>Price</th>
						</tr>
					</thead>
					<tbody>
						{products.map((product) => (
							<tr key={product.id}>
								<td>
									<img
										src={new URL(product.imageUrl, API_BASE_URL).href}
										alt={product.name}
									/>
								</td>
								<td>{product.name}</td>
								<td>{product.category}</td>
								<td className={styles.price}>
									{product.price}
									{product.currency}
								</td>
							</tr>
						))}
					</tbody>
				</table>
				{products.length === 0 && <p>No products found</p>}
			</div>
		</div>
	);
}
