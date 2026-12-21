import { Link, useParams } from "react-router";
import { useAsyncData } from "../../hooks/useAsyncData";
import { getProduct } from "../../services/products";
import { API_BASE_URL } from "../../services/api";
import { Spinner } from "../../shared/ui/Spinner";
import { ErrorState } from "../../shared/ui/ErrorState";
import { ArrowLeftIcon, TrashIcon } from "../../shared/ui/Icons";
import { DeleteProductModal } from "./DeleteProductModal";
import { useState } from "react";
import styles from "./Products.module.css";

export function ProductDetailPage() {
	const { id } = useParams();

	const [isDeleteOpen, setDeleteOpen] = useState(false);

	const {
		data: product,
		loading,
		error,
	} = useAsyncData(`/api/products/${id}`, () => getProduct(id));

	if (loading) return <Spinner />;
	if (error) return <ErrorState />;

	return (
		<div className={styles.detailPage} id="product-detail">
			<Link className={styles.backLink} to="/products">
				<ArrowLeftIcon />
				Products
			</Link>
			<h1>{product.name}</h1>
			<div className={styles.detailGrid}>
				<div className={styles.detailImage}>
					<img
						className={styles.detailImageLight}
						src={new URL(product.imageUrl, API_BASE_URL).href}
						alt={product.name}
					/>
				</div>
				<div className={styles.detailPanel}>
					<dl>
						<div>
							<dt>Name</dt>
							<dd>{product.name}</dd>
						</div>
						<div>
							<dt>Category</dt>
							<dd>{product.category}</dd>
						</div>
						<div>
							<dt>Price</dt>
							<dd>{product.price}</dd>
						</div>
					</dl>
					<button
						className={styles.deleteButton}
						type="button"
						onClick={() => setDeleteOpen(true)}
					>
						<TrashIcon />
						Delete product
					</button>
				</div>
			</div>
			{isDeleteOpen && (
				<DeleteProductModal
					productName={product.name}
					onClose={() => setDeleteOpen(false)}
				/>
			)}
		</div>
	);
}
