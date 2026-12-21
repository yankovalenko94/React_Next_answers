import { useAsyncData } from "../../hooks/useAsyncData";
import { API_BASE_URL } from "../../services/api";
import { getProducts } from "../../services/products";
import { Link } from "react-router";
import { ErrorState } from "../../shared/ui/ErrorState";
import { Spinner } from "../../shared/ui/Spinner";
import styles from "./Products.module.css";

export function ProductTable({ category }) {
	const key = category
		? `/api/products?category=${encodeURIComponent(category)}`
		: "/api/products";
	const {
		data: products,
		loading,
		error,
	} = useAsyncData(key, () => getProducts({ category }));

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
								<td>
									<Link to={`/products/${product.id}`}>{product.name}</Link>
								</td>
								<td>{product.category}</td>
								<td className={styles.price}>{product.price}</td>
							</tr>
						))}
					</tbody>
				</table>
				{products.length === 0 && <p>No products found.</p>}
			</div>
		</div>
	);
}
